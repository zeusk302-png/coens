(() => {
  "use strict";
  const byId = id => document.getElementById(id);
  const examples = [
    { title: "회의실 프로젝터 점검", person: "본인", date: "2026-12-22", status: "진행" },
    { title: "화상회의 계정 확인", person: "본인", date: "2026-12-23", status: "접수" },
    { title: "안내문 오탈자 수정", person: "짝", date: "2026-12-21", status: "완료" }
  ];
  const states = ["접수", "진행", "완료"];
  const labels = { person: "담당자", date: "마감일" };
  const panel = byId("panel");
  let entries, columns, filter, progress, onSave;

  function start(filled) {
    entries = filled ? examples.map(row => ({ ...row })) : [];
    columns = filled ? ["person", "date"] : [];
    filter = [];
    progress = "start";
    render();
  }

  function ready() {
    return columns.length === 2 && examples.every(example =>
      entries.some(row => Object.keys(example).every(key => example[key] === row[key]))
    );
  }

  function guide() {
    if (filter.length && !ready()) {
      return ["전체 확인", "필터 지우기를 눌러 모든 요청을 표시한 후 입력을 계속하세요."];
    }
    if (!entries.length) {
      return ["첫 요청", "제목과 상태 열이 준비됐습니다. 새 항목 추가에서 ‘회의실 프로젝터 점검’을 접수로 저장하세요."];
    }
    if (!columns.includes("person")) {
      return ["담당자 열", "열 추가를 누르고 ‘담당자’를 고르세요. 한 사람만 지정할 수 있게 설정합니다."];
    }
    if (!columns.includes("date")) {
      return ["마감일 열", "열 추가를 누르고 ‘마감일’을 고르세요. 시간 없이 날짜만 표시합니다."];
    }
    for (const item of examples) {
      const row = entries.find(entry => entry.title === item.title);
      if (!row) {
        return ["새 요청", "‘" + item.title + "’을 접수로 등록하세요. 담당자는 " + item.person + ", 마감일은 " + item.date + "입니다."];
      }
      if (row.person !== item.person || row.date !== item.date) {
        return ["정보 보완", "‘" + item.title + "’을 편집하세요. 담당자는 " + item.person + ", 마감일은 " + item.date + "입니다."];
      }
    }
    if (!ready()) {
      return ["상태 편집", "점검은 진행, 계정 확인은 접수, 오탈자 수정은 완료입니다. 각 요청의 편집을 눌러 상태를 맞춰 보세요."];
    }
    if (progress === "filtered") {
      return ["미완료 2건", "완료한 요청이 목록에서 사라졌습니다. 필터 지우기를 누르면 몇 건이 보일까요?"];
    }
    if (progress === "done") {
      return ["실습 완료", "세 건이 다시 보입니다. 완료한 요청은 필터를 적용하는 동안에만 숨겨졌습니다."];
    }
    return ["필터 실습", "‘상태 ▾’를 눌러 접수와 진행만 선택하고 적용하세요. 처리할 요청은 몇 건인가요?"];
  }

  function render() {
    const visible = entries.filter(entry => !filter.length || filter.includes(entry.status));
    const [topic, instruction] = guide();
    byId("topic").textContent = topic;
    byId("instruction").textContent = instruction;
    byId("clear").hidden = !filter.length;
    byId("filter").classList.toggle("selected", Boolean(filter.length));
    byId("count").textContent = (filter.length ? filter.join(", ") + "　" : "") +
      "전체 " + entries.length + "건 중 " + visible.length + "건 표시";
    byId("create").disabled = entries.length === examples.length;
    byId("add-column").disabled = columns.length === 2;
    const cols = Object.keys(labels).filter(key => columns.includes(key));
    for (const key of Object.keys(labels)) byId(key + "-col").hidden = !columns.includes(key);
    const body = byId("entries");
    body.replaceChildren();
    for (const row of visible) {
      const tr = document.createElement("tr");
      const th = document.createElement("th");
      th.scope = "row";
      th.textContent = row.title;
      tr.append(th);
      const status = tr.insertCell();
      status.className = "stage s" + states.indexOf(row.status);
      status.textContent = row.status;
      for (const key of cols) {
        const td = tr.insertCell();
        td.className = "meta";
        td.dataset.label = labels[key];
        td.textContent = row[key] || "미지정";
      }
      const edit = tr.insertCell();
      edit.className = "edit";
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = "편집";
      button.setAttribute("aria-label", row.title + " 편집");
      button.addEventListener("click", () => openEntry(row));
      edit.append(button);
      body.append(tr);
    }
    if (!visible.length) {
      const empty = body.insertRow().insertCell();
      empty.colSpan = 3 + cols.length;
      empty.className = "empty";
      empty.textContent = filter.length
        ? "선택한 상태의 요청이 없습니다. 필터 지우기를 눌러 보세요."
        : "아직 요청이 없습니다. 새 항목 추가로 첫 요청을 등록하세요.";
    }
  }

  function open(title, fields, submit, handler) {
    byId("panel-title").textContent = title;
    byId("fields").innerHTML = fields;
    byId("submit").textContent = submit;
    byId("error").hidden = true;
    onSave = handler;
    panel.showModal();
  }
  byId("editor").addEventListener("submit", event => {
    event.preventDefault();
    const error = onSave(new FormData(event.target));
    if (error) {
      byId("error").textContent = error;
      byId("error").hidden = false;
      return;
    }
    panel.close();
    render();
  });
  byId("cancel").addEventListener("click", () => panel.close());

  // 모든 선택지는 이 파일 안에 정의된 연습용 값으로만 구성한다.
  function dropdown(key, name, choices, selected) {
    return '<label class="field">' + name + '<select name="' + key + '">' +
      choices.map(value => '<option value="' + value + '"' + (value === selected ? " selected" : "") +
        ">" + (value || "미지정") + "</option>").join("") + "</select></label>";
  }
  function options(key, name, choices, selected, multi = false) {
    return "<fieldset><legend>" + name + '</legend><div class="options">' +
      choices.map(value => '<label class="option"><input type="' + (multi ? "checkbox" : "radio") +
        '" name="' + key + '" value="' + value + '"' + (selected.includes(value) ? " checked" : "") +
        ">" + value + "</label>").join("") + "</div></fieldset>";
  }
  function openEntry(row) {
    const titles = examples.map(item => item.title).filter(title => !entries.some(item => item.title === title));
    const fields = [
      row ? "<p><b>" + row.title + "</b></p>" : dropdown("title", "제목", titles, titles[0]),
      options("status", "상태", states, [row?.status || "접수"]),
      columns.includes("person") ? dropdown("person", "담당자", ["", "본인", "짝"], row?.person) : "",
      columns.includes("date") ? dropdown("date", "마감일", ["", ...examples.map(item => item.date).sort()], row?.date) : ""
    ];
    open(row ? "항목 편집" : "새 항목 추가", fields.join(""), "저장", data => {
      if (row) Object.assign(row, Object.fromEntries(data));
      else entries.push(Object.fromEntries(data));
      progress = "start";
    });
  }
  byId("create").addEventListener("click", () => openEntry());
  byId("add-column").addEventListener("click", () => {
    const available = Object.keys(labels).filter(key => !columns.includes(key));
    const names = available.map(key => labels[key]);
    const types = ["선택", "사용자 또는 그룹", "날짜 및 시간"];
    open("열 추가", dropdown("name", "열 이름", names, names[0]) +
      dropdown("type", "열 형식", types, types[0]) + '<div id="config"></div>', "저장", data => {
      const key = available.find(key => labels[key] === data.get("name"));
      const desired = key === "person" ? types[1] : types[2];
      if (data.get("type") !== desired) return labels[key] + " 열의 형식은 ‘" + desired + "’을 선택하세요.";
      if (data.get("config") === "예") return key === "person" ? "한 사람만 선택하려면 복수 선택을 끄세요." : "날짜만 보이도록 시간 포함을 끄세요.";
      columns.push(key);
    });
    const field = byId("editor").elements.type;
    field.addEventListener("change", () => {
      byId("config").innerHTML = field.value === types[0] ? "" :
        options("config", field.value === types[1] ? "복수 선택 허용" : "시간 포함", ["예", "아니요"], ["아니요"]);
      byId("error").hidden = true;
    });
  });

  function setFilter(selected) {
    const previous = progress;
    filter = selected.length === states.length ? [] : selected;
    progress = "start";
    if (ready()) {
      if (filter.length === 2 && !filter.includes("완료")) progress = "filtered";
      if (!filter.length && previous === "filtered") progress = "done";
    }
  }
  byId("filter").addEventListener("click", () => {
    open("상태 필터링 기준", options("status", "표시할 상태를 모두 선택하세요.", states, filter, true), "적용", data => {
      const selected = data.getAll("status");
      if (!selected.length) return "한 가지 이상 선택하세요. 세 가지를 모두 선택하면 전체가 보입니다.";
      setFilter(selected);
    });
  });
  byId("clear").addEventListener("click", () => {
    setFilter([]);
    render();
    byId("filter").focus();
  });
  function replace(filled) {
    if (!entries.length && !columns.length) return start(filled);
    const title = filled ? "완성 예시를 불러올까요?" : "처음부터 다시 할까요?";
    const text = filled ? "지금까지 연습한 내용을 완성된 세 건으로 바꿉니다." : "연습한 내용을 지우고 제목과 상태 열만 남깁니다.";
    open(title, "<p>" + text + "</p>", filled ? "불러오기" : "초기화", () => start(filled));
  }
  byId("reset").addEventListener("click", () => replace(false));
  byId("load-example").addEventListener("click", () => replace(true));
  start(location.hash === "#example");
})();
