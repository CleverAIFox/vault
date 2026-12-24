import { App, Notice, Platform, Plugin, PluginSettingTab, Setting, TFile, normalizePath, requestUrl } from "obsidian";
import { applyPlan, joinRoot, type FileOps } from "./apply.ts";
import { parseList, shouldSync } from "./filter.ts";
import { GitHubReader, type HttpGet } from "./github.ts";
import { isEmpty, planSync } from "./plan.ts";
import { DEFAULT_SETTINGS, SECRET_ID, fromPersisted, toPersisted, type SyncSettings } from "./settings.ts";

/** 이벤트로 시작한 동기화끼리의 최소 간격. 주기 동기화가 아니라 몰린 이벤트를 하나로 줄이는 용도다. */
const EVENT_GAP_MS = 30_000;

type Trigger = "open" | "resume" | "focus" | "manual";

/** GitHub로 가는 유일한 HTTP 함수. method는 늘 GET이다. */
const httpGet: HttpGet = async (url, headers) => {
  const res = await requestUrl({ url, method: "GET", headers, throw: false });
  return { status: res.status, text: res.text, arrayBuffer: res.arrayBuffer };
};

export default class ReadonlySyncPlugin extends Plugin {
  settings: SyncSettings = { ...DEFAULT_SETTINGS };
  private running = false;
  private lastEventAttempt = 0;
  private tokenNoticeShown = false;

  async onload(): Promise<void> {
    this.settings = fromPersisted(await this.loadData());
    this.addRibbonIcon("refresh-cw", "vault 동기화(받기만)", () => void this.sync("manual"));
    this.addCommand({ id: "sync-now", name: "지금 동기화", callback: () => void this.sync("manual") });
    this.addSettingTab(new SyncSettingTab(this.app, this));

    this.app.workspace.onLayoutReady(() => void this.sync("open"));
    this.registerDomEvent(document, "visibilitychange", () => {
      if (document.visibilityState === "visible") void this.sync("resume");
    });
    if (Platform.isDesktopApp) this.registerDomEvent(window, "focus", () => void this.sync("focus"));
  }

  async saveSettings(): Promise<void> {
    await this.saveData(toPersisted(this.settings));
  }

  getToken(): string | null {
    const t = this.app.secretStorage.getSecret(SECRET_ID);
    return t && t.trim() !== "" ? t.trim() : null;
  }

  setToken(value: string | null): void {
    this.app.secretStorage.setSecret(SECRET_ID, value?.trim() ?? "");
    this.tokenNoticeShown = false;
  }

  async sync(trigger: Trigger): Promise<void> {
    if (this.running) return;
    const now = Date.now();
    if (trigger !== "manual") {
      if (now - this.lastEventAttempt < EVENT_GAP_MS) return;
      this.lastEventAttempt = now;
    }
    this.running = true;
    try {
      const s = this.settings;
      const reader = new GitHubReader(httpGet, s.owner, s.repo, () => this.getToken(), () => {
        if (!this.tokenNoticeShown) {
          new Notice("GitHub 토큰이 만료됐거나 거부됐다. 토큰 없이 읽는다. 설정에서 토큰을 바꿔 달라.", 10_000);
          this.tokenNoticeShown = true;
        }
      });

      const sha = await reader.latestSha(s.branch);
      if (sha === s.lastSha) {
        if (trigger === "manual") new Notice("이미 최신이다.");
        return;
      }

      const opts = { extensions: s.extensions, excludePrefixes: s.excludePrefixes };
      const remote = (await reader.tree(sha))
        .filter((e) => shouldSync(e.path, opts))
        .map((e) => ({ path: e.path, sha: e.sha }));
      const plan = planSync(remote, s.manifest);

      if (!isEmpty(plan)) {
        const result = await applyPlan(plan, this.fileOps(), (p) => reader.raw(sha, p), s.targetFolder);
        new Notice(`vault 동기화: 받음 ${result.downloaded}, 옮김 ${result.renamed}, 지움 ${result.removed}`);
      } else if (trigger === "manual") {
        new Notice("바뀐 파일이 없다.");
      }
      // 모든 파일을 적용한 뒤에만 기록한다. 중간에 실패하면 다음에 다시 맞춘다.
      s.manifest = plan.next;
      s.lastSha = sha;
      await this.saveSettings();
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      console.error("vault-readonly-sync", e);
      new Notice(`vault 동기화 실패: ${msg}`, 10_000);
    } finally {
      this.running = false;
    }
  }

  private fileOps(): FileOps {
    const vault = this.app.vault;
    const ensureParent = async (path: string) => {
      const parts = path.split("/").slice(0, -1);
      for (let i = 1; i <= parts.length; i++) {
        const dir = parts.slice(0, i).join("/");
        if (!(await vault.adapter.exists(dir))) await vault.createFolder(dir);
      }
    };
    return {
      exists: (p) => vault.adapter.exists(normalizePath(p)),
      write: async (p, data) => {
        const path = normalizePath(p);
        const file = vault.getAbstractFileByPath(path);
        if (file instanceof TFile) return vault.modifyBinary(file, data);
        await ensureParent(path);
        if (await vault.adapter.exists(path)) return vault.adapter.writeBinary(path, data);
        await vault.createBinary(path, data);
      },
      remove: async (p) => {
        const path = normalizePath(p);
        const file = vault.getAbstractFileByPath(path);
        if (file) return vault.delete(file);
        await vault.adapter.remove(path);
      },
      rename: async (from, to) => {
        const src = normalizePath(from);
        const dst = normalizePath(to);
        await ensureParent(dst);
        const file = vault.getAbstractFileByPath(src);
        if (file) return vault.rename(file, dst);
        await vault.adapter.rename(src, dst);
      },
    };
  }
}

class SyncSettingTab extends PluginSettingTab {
  private readonly plugin: ReadonlySyncPlugin;

  constructor(app: App, plugin: ReadonlySyncPlugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display(): void {
    const { containerEl } = this;
    const s = this.plugin.settings;
    const save = () => this.plugin.saveSettings();
    containerEl.empty();

    containerEl.createEl("p", {
      text: "GitHub 저장소에서 받기만 한다. 이 보관함에서 고친 내용은 GitHub로 가지 않고, 다음 동기화에서 덮어쓰일 수 있다.",
    });

    new Setting(containerEl).setName("저장소 소유자").addText((t) =>
      t.setValue(s.owner).onChange(async (v) => {
        s.owner = v.trim();
        await save();
      }),
    );
    new Setting(containerEl).setName("저장소").addText((t) =>
      t.setValue(s.repo).onChange(async (v) => {
        s.repo = v.trim();
        await save();
      }),
    );
    new Setting(containerEl).setName("브랜치").addText((t) =>
      t.setValue(s.branch).onChange(async (v) => {
        s.branch = v.trim() || "main";
        await save();
      }),
    );
    new Setting(containerEl)
      .setName("받을 폴더")
      .setDesc("보관함 안의 폴더. 비우면 보관함 맨 위에 받는다.")
      .addText((t) =>
        t.setValue(s.targetFolder).onChange(async (v) => {
          s.targetFolder = v.trim();
          await save();
        }),
      );
    new Setting(containerEl)
      .setName("받을 확장자")
      .setDesc("쉼표로 구분한다.")
      .addText((t) =>
        t.setValue(s.extensions.join(", ")).onChange(async (v) => {
          s.extensions = parseList(v, true);
          await save();
        }),
      );
    new Setting(containerEl)
      .setName("받지 않을 경로")
      .setDesc("쉼표로 구분한 경로 앞부분. 점(.)으로 시작하는 경로는 늘 받지 않는다.")
      .addText((t) =>
        t.setValue(s.excludePrefixes.join(", ")).onChange(async (v) => {
          s.excludePrefixes = parseList(v);
          await save();
        }),
      );

    const hasToken = this.plugin.getToken() !== null;
    new Setting(containerEl)
      .setName("GitHub 토큰(선택)")
      .setDesc(
        `공개 저장소 읽기 전용 토큰. 이 기기의 Obsidian 비밀 저장소에만 두고 플러그인 설정 파일에는 쓰지 않는다. 현재: ${hasToken ? "있음" : "없음"}.`,
      )
      .addText((t) => {
        t.inputEl.type = "password";
        t.setPlaceholder(hasToken ? "저장됨(바꾸려면 새로 입력)" : "github_pat_…");
        t.inputEl.addEventListener("change", () => {
          const v = t.getValue().trim();
          if (v !== "") this.plugin.setToken(v);
          t.setValue("");
          this.display();
        });
      })
      .addButton((b) =>
        b.setButtonText("토큰 지우기").onClick(() => {
          this.plugin.setToken(null);
          this.display();
        }),
      );

    new Setting(containerEl)
      .setName("다시 맞추기")
      .setDesc("마지막 커밋 기록을 지워, 다음 동기화에서 원격 파일 목록 전체와 다시 비교한다.")
      .addButton((b) =>
        b.setButtonText("다시 맞추기").onClick(async () => {
          s.lastSha = null;
          await save();
          await this.plugin.sync("manual");
        }),
      );

    containerEl.createEl("p", {
      text: `받는 위치: ${joinRoot(s.targetFolder, "…")}. 마지막 커밋: ${s.lastSha ?? "없음"}`,
    });
  }
}
