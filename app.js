const STORAGE_KEY = "personalHermes.scenarioSentences.v1";

const projects = [
  {
    name: "영화 뉴스 자동화",
    subtitle: "영화 뉴스레터, SNS 카드, 티스토리 발행 흐름",
    status: "순항",
    phase: "검증/개선",
    progress: 72,
    focus: "발송/발행 게이트 정리",
    last: "검증/개선",
    stages: ["정리", "설계", "구현", "검증", "운영"],
    currentStage: 4,
    warning: false,
  },
  {
    name: "Upbit 자동투자",
    subtitle: "AWS 자동매매와 PC+Tailscale 전환 준비",
    status: "진행 중",
    phase: "구현 중",
    progress: 58,
    focus: "로컬 전환 검증",
    last: "구현 중",
    stages: ["정리", "설계", "구현", "검증", "운영"],
    currentStage: 3,
    warning: false,
  },
  {
    name: "KOBIS 시장 분석",
    subtitle: "영화 시장 분석, 예매율/좌석점유율 연동",
    status: "점검 필요",
    phase: "구현 중",
    progress: 46,
    focus: "데이터 연동 보강",
    last: "구현 중",
    stages: ["정리", "설계", "구현", "검증", "운영"],
    currentStage: 3,
    warning: true,
  },
  {
    name: "클로만난사이 SNS",
    subtitle: "SNS 홍보 콘텐츠, 개인 UI, 프로젝트 관계",
    status: "순항",
    phase: "검증/개선",
    progress: 74,
    focus: "개인 UI 확장",
    last: "검증/개선",
    stages: ["정리", "설계", "구현", "검증", "운영"],
    currentStage: 4,
    warning: false,
  },
  {
    name: "주식 리서치",
    subtitle: "주식 리서치 뉴스레터와 품질 게이트",
    status: "진행 중",
    phase: "검증",
    progress: 68,
    focus: "리서치 품질 안정화",
    last: "검증/개선",
    stages: ["정리", "설계", "구현", "검증", "운영"],
    currentStage: 4,
    warning: false,
  },
  {
    name: "웹 실험실",
    subtitle: "웹/테스트 프로젝트와 하네스 정리",
    status: "점검 필요",
    phase: "검증",
    progress: 52,
    focus: "테스트 확인 대기",
    last: "검증 중",
    stages: ["정리", "설계", "구현", "검증", "운영"],
    currentStage: 4,
    warning: true,
  },
  {
    name: "시나리오 작성실",
    subtitle: "다른 노트북에서 매일 갱신되는 매일쓰기·AI 검수 앱",
    status: "진행 중",
    phase: "PC+Tailscale 운영",
    progress: 64,
    focus: "문장→형상→질문 흐름",
    last: "구현/개선",
    stages: ["정리", "설계", "구현", "검증", "운영"],
    currentStage: 4,
    warning: false,
  },
];

const graphNodes = [
  { id: "scenario", label: "시나리오 작성실", x: 170, y: 88, kind: "project", project: "시나리오 작성실" },
  { id: "obsidian", label: "Obsidian", x: 250, y: 106, kind: "resource", project: "Obsidian" },
  { id: "hermes", label: "영화 뉴스 자동화\nHermes", x: 430, y: 58, kind: "project", project: "영화 뉴스 자동화" },
  { id: "onedrive", label: "OneDrive", x: 622, y: 106, kind: "resource", project: "OneDrive" },
  { id: "upbit", label: "Upbit 자동투...", x: 715, y: 88, kind: "project", project: "Upbit 자동투자" },
  { id: "lab", label: "웹 실험실", x: 94, y: 182, kind: "project", project: "웹 실험실" },
  { id: "scale", label: "scale\n주식 리서치", x: 288, y: 232, kind: "project", project: "주식 리서치" },
  { id: "sns", label: "콘텐츠\n클로만난사이 SN...", x: 584, y: 232, kind: "project", project: "클로만난사이 SNS" },
  { id: "kobis", label: "실험\nKOBIS 시장 ...", x: 778, y: 182, kind: "project", project: "KOBIS 시장 분석" },
  { id: "center", label: "작업실", x: 430, y: 165, kind: "center", project: "작업실" },
];

const graphLinks = [
  ["center", "scenario", true],
  ["center", "obsidian", true],
  ["center", "hermes", true],
  ["center", "onedrive", true],
  ["center", "upbit", true],
  ["center", "lab", true],
  ["center", "scale", true],
  ["center", "sns", true],
  ["center", "kobis", true],
  ["scenario", "obsidian"],
  ["scenario", "onedrive"],
  ["obsidian", "hermes"],
  ["obsidian", "sns"],
  ["hermes", "onedrive"],
  ["hermes", "kobis"],
  ["upbit", "onedrive"],
  ["scale", "hermes"],
  ["scale", "kobis"],
  ["sns", "scenario"],
  ["lab", "upbit"],
];

const flowSegments = [
  { key: "기", label: "인물과 상황", progress: 100 },
  { key: "승", label: "사건과 확장", progress: 100 },
  { key: "전", label: "충돌과 전환", progress: 56 },
  { key: "결", label: "선택과 이미지", progress: 0 },
];

const pageMeta = {
  dashboard: {
    eyebrow: "Dashboard",
    title: "전체 진행상황",
    subtitle: "진행 중인 프로젝트를 한 화면에서 확인합니다.",
  },
  scenario: {
    eyebrow: "Scenario",
    title: "시나리오 작성실",
    subtitle: "전체 흐름을 확인하고 오늘의 한 줄을 바로 남깁니다.",
  },
};

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function slug(value) {
  return String(value).replace(/\s+/g, "-").replace(/[^-가-힣\w-]/g, "");
}

function getRecords() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch (_error) {
    return [];
  }
}

function saveRecords(records) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

function renderProjectCards() {
  const grid = $("#projectGrid");
  grid.innerHTML = projects
    .map((project) => {
      const stageHtml = project.stages
        .map((stage, index) => {
          const stageNumber = index + 1;
          const classes = ["stage-chip"];
          if (stageNumber < project.currentStage) classes.push("is-done");
          if (stageNumber === project.currentStage) classes.push("is-current");
          return `<span class="${classes.join(" ")}"><b>${stageNumber}</b>${escapeHtml(stage)}</span>`;
        })
        .join("");

      return `
        <article class="project-card" id="project-${slug(project.name)}" data-project-card="${escapeHtml(project.name)}">
          <header>
            <h3>${escapeHtml(project.name)}</h3>
            <span class="status-badge">${escapeHtml(project.status)}</span>
          </header>
          <p>${escapeHtml(project.subtitle)}</p>
          <div class="stage-list" aria-label="${escapeHtml(project.name)} 단계">${stageHtml}</div>
          <div class="progress-track" aria-label="${escapeHtml(project.name)} 진행률 ${project.progress}%">
            <div class="progress-fill" style="width:${project.progress}%"></div>
          </div>
          <div class="project-meta">
            <span>${escapeHtml(project.phase)}</span>
            <strong>${project.progress}%</strong>
          </div>
          <p class="muted">지금: ${escapeHtml(project.focus)}<br />최근 1개 기록 · ${escapeHtml(project.last)}</p>
          <button class="detail-button" type="button" data-project-detail="${escapeHtml(project.name)}">자세히</button>
        </article>
      `;
    })
    .join("");

  $("#activeCount").textContent = `${projects.length}/${projects.length}`;
  const average = Math.round(projects.reduce((sum, project) => sum + project.progress, 0) / projects.length);
  $("#averageProgress").textContent = `${average}%`;
  $("#warningCount").textContent = String(projects.filter((project) => project.warning).length);
}

function renderGraph() {
  const svg = $("#projectGraph");
  const nodeById = Object.fromEntries(graphNodes.map((node) => [node.id, node]));
  const lineMarkup = graphLinks
    .map(([from, to, main]) => {
      const a = nodeById[from];
      const b = nodeById[to];
      return `<line class="graph-line${main ? " graph-line--main" : ""}" x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" />`;
    })
    .join("");

  const nodeMarkup = graphNodes
    .map((node) => {
      const radius = node.kind === "center" ? 36 : node.kind === "resource" ? 21 : 24;
      const textLines = node.label.split("\n");
      const textMarkup = textLines
        .map((line, index) => `<tspan x="${node.x}" dy="${index === 0 ? radius + 18 : 16}">${escapeHtml(line)}</tspan>`)
        .join("");
      return `
        <g class="graph-node graph-node--${node.kind}" tabindex="0" role="button" data-graph-project="${escapeHtml(node.project)}" transform="translate(0 0)">
          <circle cx="${node.x}" cy="${node.y}" r="${radius}"></circle>
          <text x="${node.x}" y="${node.y}">${textMarkup}</text>
        </g>
      `;
    })
    .join("");

  svg.innerHTML = lineMarkup + nodeMarkup;
}

function renderFlow() {
  const grid = $("#flowGrid");
  grid.innerHTML = flowSegments
    .map(
      (segment) => `
        <article class="flow-segment ${segment.progress >= 100 ? "is-complete" : ""}" style="--segment-progress:${segment.progress}%">
          <b>${escapeHtml(segment.key)}</b>
          <span>${segment.progress}%</span>
          <div class="flow-mini-track"><i style="--segment-progress:${segment.progress}%"></i></div>
          <small>${escapeHtml(segment.label)}</small>
        </article>
      `,
    )
    .join("");
}

function setActivePage(page) {
  const safePage = pageMeta[page] ? page : "dashboard";
  $$(".page").forEach((element) => element.classList.toggle("is-active", element.dataset.page === safePage));
  $$("[data-page-link]").forEach((element) => {
    element.classList.toggle("is-active", element.dataset.pageLink === safePage);
  });

  $("#pageEyebrow").textContent = pageMeta[safePage].eyebrow;
  $("#pageTitle").textContent = pageMeta[safePage].title;
  $("#pageSubtitle").textContent = pageMeta[safePage].subtitle;

  history.replaceState(null, "", `#${safePage}`);
}

function updateScenarioSummary() {
  const records = getRecords().sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  const count = records.length;
  const scenarioProject = projects.find((project) => project.name === "시나리오 작성실");
  const progress = scenarioProject?.progress ?? 64;

  $("#scenarioProgressInline").textContent = `${progress}%`;
  $("#scenarioProgressTitle").textContent = `${progress}%`;
  $("#scenarioRecordInline").textContent = `${count}개 기록`;
  $("#scenarioRecordTitle").textContent = `${count}개 기록`;

  if (count > 0) {
    const latest = records[0];
    $("#lastSentenceLine").textContent = `직전 문장: ${latest.text}`;
    $("#scenarioRecordMeta").textContent = `${count}개 기록 · ${formatDateTime(latest.createdAt)}`;
  } else {
    $("#lastSentenceLine").textContent = "아직 직전에 쓴 문장이 없습니다. 오늘 첫 문장을 남겨보세요.";
    $("#scenarioRecordMeta").textContent = "0개 기록 · 갱신 대기";
  }
}

function formatDateTime(isoString) {
  const date = isoString ? new Date(isoString) : new Date();
  if (Number.isNaN(date.getTime())) return "시간 확인 필요";
  return new Intl.DateTimeFormat("ko-KR", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function focusProject(projectName) {
  if (projectName === "시나리오 작성실") {
    setActivePage("scenario");
    $("#writingPanel").scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  setActivePage("dashboard");
  const card = $(`[data-project-card="${CSS.escape(projectName)}"]`);
  if (card) {
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    card.classList.remove("is-highlighted");
    window.requestAnimationFrame(() => card.classList.add("is-highlighted"));
  }
  const status = $("#graphStatus");
  if (status) status.textContent = `${projectName}: 연결된 작업 맥락을 확인합니다.`;
}

function attachEvents() {
  document.addEventListener("click", (event) => {
    const pageLink = event.target.closest("[data-page-link]");
    if (pageLink) {
      setActivePage(pageLink.dataset.pageLink);
      return;
    }

    const projectLink = event.target.closest("[data-project]");
    if (projectLink) {
      focusProject(projectLink.dataset.project);
      return;
    }

    const graphNode = event.target.closest("[data-graph-project]");
    if (graphNode) {
      focusProject(graphNode.dataset.graphProject);
      return;
    }

    const detailButton = event.target.closest("[data-project-detail]");
    if (detailButton) {
      focusProject(detailButton.dataset.projectDetail);
      return;
    }

    const panelButton = event.target.closest("[data-open-panel]");
    if (panelButton) {
      const label = panelButton.dataset.openPanel === "kanban" ? "칸반은 다음 구현 슬롯으로 남겨둡니다." : "대화 패널은 향후 연동 예정입니다.";
      $("#graphStatus").textContent = label;
    }
  });

  document.addEventListener("keydown", (event) => {
    const graphNode = event.target.closest?.("[data-graph-project]");
    if (graphNode && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      focusProject(graphNode.dataset.graphProject);
    }
  });

  $("#refreshButton").addEventListener("click", () => {
    $("#lastRefreshed").textContent = `마지막 갱신: ${formatDateTime(new Date().toISOString())}`;
    updateScenarioSummary();
  });

  $("#openWritingButton").addEventListener("click", openWriting);
  $("#todayFocusCard").addEventListener("click", openWriting);

  const input = $("#sentenceInput");
  input.addEventListener("input", () => {
    $("#charCount").textContent = String(input.value.length);
    $("#saveState").textContent = input.value.trim() ? "작성 중" : "저장 대기";
    $("#saveState").classList.remove("is-saved");
  });

  $("#saveSentenceButton").addEventListener("click", () => {
    const text = input.value.trim();
    if (!text) {
      input.focus();
      $("#saveState").textContent = "문장을 먼저 입력하세요";
      $("#saveState").classList.remove("is-saved");
      return;
    }

    const records = getRecords();
    records.push({
      id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}`,
      text,
      createdAt: new Date().toISOString(),
    });
    saveRecords(records);
    input.value = "";
    $("#charCount").textContent = "0";
    $("#saveState").textContent = "저장 완료";
    $("#saveState").classList.add("is-saved");
    updateScenarioSummary();
  });
}

function openWriting() {
  setActivePage("scenario");
  $("#writingPanel").scrollIntoView({ behavior: "smooth", block: "start" });
  window.setTimeout(() => $("#sentenceInput").focus(), 260);
}

function boot() {
  renderProjectCards();
  renderGraph();
  renderFlow();
  attachEvents();
  updateScenarioSummary();

  const pageFromHash = location.hash.replace("#", "");
  setActivePage(pageMeta[pageFromHash] ? pageFromHash : "dashboard");
}

boot();
