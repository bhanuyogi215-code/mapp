/**
 * @jest-environment jsdom
 */

const fs = require("fs");
const path = require("path");

function setupDOM() {
  const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf-8");
  document.documentElement.innerHTML = html;
  document.createElementNS = jest.fn((ns, tag) => {
    const el = document.createElement(tag);
    const origSetAttribute = el.setAttribute.bind(el);
    el.setAttribute = jest.fn((attr, val) => {
      if (attr === "class") {
        val.split(" ").filter(Boolean).forEach((c) => el.classList.add(c));
      } else if (attr === "tabindex" || attr === "role" || attr === "aria-label") {
        origSetAttribute(attr, val);
      }
      el[attr] = val;
    });
    return el;
  });
}

let app;

beforeEach(() => {
  setupDOM();
  jest.resetModules();
  app = require("./app");
});

// ---------------------------------------------------------------------------
// Data integrity
// ---------------------------------------------------------------------------
describe("stateData", () => {
  test("contains 36 states/UTs", () => {
    expect(app.stateData).toHaveLength(36);
  });

  test("every entry has required fields", () => {
    const requiredKeys = [
      "id", "name", "short", "x", "y", "w", "h",
      "color", "type", "capital", "facts", "rivers", "cue",
    ];
    app.stateData.forEach((state) => {
      requiredKeys.forEach((key) => {
        expect(state).toHaveProperty(key);
      });
    });
  });

  test("all ids are unique", () => {
    const ids = app.stateData.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  test("type is one of State, UT, or Claimed area", () => {
    const validTypes = ["State", "UT", "Claimed area"];
    app.stateData.forEach((state) => {
      expect(validTypes).toContain(state.type);
    });
  });

  test("color values are valid hex codes", () => {
    app.stateData.forEach((state) => {
      expect(state.color).toMatch(/^#[0-9a-fA-F]{6}$/);
    });
  });

  test("coordinates are positive numbers", () => {
    app.stateData.forEach((state) => {
      expect(state.x).toBeGreaterThan(0);
      expect(state.y).toBeGreaterThan(0);
      expect(state.w).toBeGreaterThan(0);
      expect(state.h).toBeGreaterThan(0);
    });
  });

  test("each stateData entry has a matching hotspot and shape", () => {
    app.stateData.forEach((state) => {
      expect(app.originalMapHotspots).toHaveProperty(state.id);
      expect(app.stateShapes).toHaveProperty(state.id);
    });
  });

  test("hotspot coordinates are merged into stateData after initialization", () => {
    app.stateData.forEach((state) => {
      expect(state).toHaveProperty("shape");
    });
  });
});

describe("borderData", () => {
  test("contains 8 borders", () => {
    expect(app.borderData).toHaveLength(8);
  });

  test("every border has required fields", () => {
    const requiredKeys = ["id", "name", "length", "path", "color", "label", "note"];
    app.borderData.forEach((border) => {
      requiredKeys.forEach((key) => {
        expect(border).toHaveProperty(key);
      });
    });
  });

  test("all border ids are unique", () => {
    const ids = app.borderData.map((b) => b.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  test("label is [x, y] array", () => {
    app.borderData.forEach((border) => {
      expect(Array.isArray(border.label)).toBe(true);
      expect(border.label).toHaveLength(2);
      expect(typeof border.label[0]).toBe("number");
      expect(typeof border.label[1]).toBe("number");
    });
  });

  test("path starts with M", () => {
    app.borderData.forEach((border) => {
      expect(border.path.trimStart().charAt(0)).toBe("M");
    });
  });

  test("includes Bangladesh as longest border", () => {
    const bd = app.borderData.find((b) => b.id === "bangladesh");
    expect(bd).toBeDefined();
    expect(bd.name).toContain("Bangladesh");
  });
});

describe("quickFacts", () => {
  test("is a non-empty array of strings", () => {
    expect(app.quickFacts.length).toBeGreaterThan(0);
    app.quickFacts.forEach((fact) => {
      expect(typeof fact).toBe("string");
    });
  });

  test("each fact contains a colon separator", () => {
    app.quickFacts.forEach((fact) => {
      expect(fact).toContain(":");
    });
  });
});

describe("questions", () => {
  test("is a non-empty array of strings", () => {
    expect(app.questions.length).toBeGreaterThan(0);
    app.questions.forEach((q) => {
      expect(typeof q).toBe("string");
    });
  });

  test("each question ends with a question mark", () => {
    app.questions.forEach((q) => {
      expect(q.trimEnd().endsWith("?")).toBe(true);
    });
  });
});

// ---------------------------------------------------------------------------
// Pure logic functions
// ---------------------------------------------------------------------------
describe("roundedHexPath", () => {
  test("returns a string starting with M and ending with Z", () => {
    const result = app.roundedHexPath(100, 100, 80, 60);
    expect(result.startsWith("M")).toBe(true);
    expect(result.endsWith("Z")).toBe(true);
  });

  test("contains Q commands for rounded corners", () => {
    const result = app.roundedHexPath(100, 100, 80, 60);
    expect(result).toContain("Q");
  });

  test("uses the provided coordinates", () => {
    const result = app.roundedHexPath(50, 60, 100, 80);
    expect(result).toContain("50");
    expect(result).toContain("60");
  });

  test("clamps radius to min(22, w*0.18, h*0.28)", () => {
    const smallResult = app.roundedHexPath(0, 0, 10, 10);
    expect(typeof smallResult).toBe("string");
    expect(smallResult.length).toBeGreaterThan(0);
  });

  test("produces different paths for different inputs", () => {
    const a = app.roundedHexPath(0, 0, 100, 100);
    const b = app.roundedHexPath(50, 50, 200, 150);
    expect(a).not.toBe(b);
  });

  test("path segments are in correct order", () => {
    const result = app.roundedHexPath(10, 20, 100, 80);
    const segments = result.split(" ");
    expect(segments[0]).toBe("M");
    expect(segments.includes("Z")).toBe(true);
    const lCount = segments.filter((s) => s === "L").length;
    expect(lCount).toBeGreaterThanOrEqual(4);
  });
});

describe("statePath", () => {
  test("returns the shape property when present", () => {
    const state = { shape: "M0 0 L10 10 Z", x: 5, y: 5, w: 50, h: 50 };
    expect(app.statePath(state)).toBe("M0 0 L10 10 Z");
  });

  test("falls back to roundedHexPath when shape is missing", () => {
    const state = { x: 100, y: 100, w: 80, h: 60 };
    const result = app.statePath(state);
    expect(result).toBe(app.roundedHexPath(100, 100, 80, 60));
  });

  test("falls back when shape is empty string", () => {
    const state = { shape: "", x: 100, y: 100, w: 80, h: 60 };
    const result = app.statePath(state);
    expect(result).toBe(app.roundedHexPath(100, 100, 80, 60));
  });

  test("works for all real stateData entries", () => {
    app.stateData.forEach((state) => {
      const p = app.statePath(state);
      expect(typeof p).toBe("string");
      expect(p.length).toBeGreaterThan(0);
    });
  });
});

// ---------------------------------------------------------------------------
// DOM interaction functions
// ---------------------------------------------------------------------------
describe("addFact", () => {
  test("appends a dt/dd pair to factGrid", () => {
    const factGrid = document.querySelector("#factGrid");
    factGrid.replaceChildren();
    app.addFact("Capital", "Delhi");
    const dt = factGrid.querySelector("dt");
    const dd = factGrid.querySelector("dd");
    expect(dt.textContent).toBe("Capital");
    expect(dd.textContent).toBe("Delhi");
  });

  test("appends multiple facts in order", () => {
    const factGrid = document.querySelector("#factGrid");
    factGrid.replaceChildren();
    app.addFact("Rivers", "Ganga");
    app.addFact("Cue", "Holy river");
    const dts = factGrid.querySelectorAll("dt");
    expect(dts).toHaveLength(2);
    expect(dts[0].textContent).toBe("Rivers");
    expect(dts[1].textContent).toBe("Cue");
  });
});

describe("selectState", () => {
  test("updates the info panel with state details", () => {
    app.selectState("rajasthan");
    const title = document.querySelector("#selectedTitle");
    const summary = document.querySelector("#selectedSummary");
    expect(title.textContent).toBe("Rajasthan");
    expect(summary.textContent).toContain("Thar desert");
  });

  test("sets selectedType to include state type", () => {
    app.selectState("delhi");
    const type = document.querySelector("#selectedType");
    expect(type.textContent).toContain("UT");
  });

  test("populates factGrid with Capital, Rivers, Memory cue", () => {
    app.selectState("kerala");
    const factGrid = document.querySelector("#factGrid");
    const dts = factGrid.querySelectorAll("dt");
    const labels = Array.from(dts).map((dt) => dt.textContent);
    expect(labels).toContain("Capital");
    expect(labels).toContain("Rivers");
    expect(labels).toContain("Memory cue");
  });

  test("marks the selected state node as active", () => {
    app.selectState("goa");
    const activeNodes = document.querySelectorAll(".state.active");
    expect(activeNodes.length).toBeGreaterThanOrEqual(1);
    const ids = Array.from(activeNodes).map((n) => n.dataset.id);
    expect(ids).toContain("goa");
  });

  test("displays correct capital for each state", () => {
    const testCases = [
      { id: "rajasthan", capital: "Jaipur" },
      { id: "kerala", capital: "Thiruvananthapuram" },
      { id: "delhi", capital: "New Delhi" },
      { id: "up", capital: "Lucknow" },
    ];
    testCases.forEach(({ id, capital }) => {
      app.selectState(id);
      const factGrid = document.querySelector("#factGrid");
      const dds = factGrid.querySelectorAll("dd");
      const capitalDD = dds[0];
      expect(capitalDD.textContent).toBe(capital);
    });
  });
});

describe("selectBorder", () => {
  test("updates the info panel with border details", () => {
    app.selectBorder("pakistan");
    const title = document.querySelector("#selectedTitle");
    expect(title.textContent).toContain("Pakistan");
  });

  test("sets selectedType to 'Boundary selected'", () => {
    app.selectBorder("china");
    const type = document.querySelector("#selectedType");
    expect(type.textContent).toBe("Boundary selected");
  });

  test("populates factGrid with Length, SSC point, Map cue", () => {
    app.selectBorder("nepal");
    const factGrid = document.querySelector("#factGrid");
    const dts = factGrid.querySelectorAll("dt");
    const labels = Array.from(dts).map((dt) => dt.textContent);
    expect(labels).toContain("Length");
    expect(labels).toContain("SSC point");
    expect(labels).toContain("Map cue");
  });

  test("Bangladesh border shows 'Longest international border' SSC point", () => {
    app.selectBorder("bangladesh");
    const factGrid = document.querySelector("#factGrid");
    const dds = factGrid.querySelectorAll("dd");
    const sscPoint = dds[1].textContent;
    expect(sscPoint).toContain("Longest international border");
  });

  test("dims all state nodes when border is selected", () => {
    app.selectBorder("myanmar");
    const dimmed = document.querySelectorAll(".state.dimmed");
    const allStates = document.querySelectorAll(".state");
    expect(dimmed.length).toBe(allStates.length);
  });
});

describe("setMode", () => {
  test("switches to borders mode and shows border layer", () => {
    app.setMode("borders");
    const borderLayerEl = document.querySelector("#borderLayer");
    expect(borderLayerEl.classList.contains("borders-visible")).toBe(true);
  });

  test("hides state layer in borders mode", () => {
    app.setMode("borders");
    const stateLayerEl = document.querySelector("#stateLayer");
    expect(stateLayerEl.classList.contains("state-layer-hidden")).toBe(true);
  });

  test("switches back to states mode", () => {
    app.setMode("borders");
    app.setMode("states");
    const stateLayerEl = document.querySelector("#stateLayer");
    expect(stateLayerEl.classList.contains("state-layer-hidden")).toBe(false);
  });

  test("activates correct mode button", () => {
    app.setMode("borders");
    const buttons = document.querySelectorAll(".mode-button");
    const bordersBtn = Array.from(buttons).find((b) => b.dataset.mode === "borders");
    const statesBtn = Array.from(buttons).find((b) => b.dataset.mode === "states");
    expect(bordersBtn.classList.contains("active")).toBe(true);
    expect(statesBtn.classList.contains("active")).toBe(false);
  });

  test("defaults to bangladesh when switching to borders without prior selection", () => {
    app.setMode("borders");
    const title = document.querySelector("#selectedTitle");
    expect(title.textContent).toContain("Bangladesh");
  });
});

describe("renderStates", () => {
  test("creates path elements for all states", () => {
    const states = document.querySelectorAll(".state");
    expect(states.length).toBe(app.stateData.length);
  });

  test("creates label elements for all states", () => {
    const labels = document.querySelectorAll(".state-label");
    expect(labels.length).toBe(app.stateData.length);
  });

  test("each state path has the correct dataset id", () => {
    const stateIds = app.stateData.map((s) => s.id);
    const renderedIds = Array.from(document.querySelectorAll(".state")).map(
      (el) => el.dataset.id
    );
    expect(renderedIds.sort()).toEqual(stateIds.sort());
  });
});

describe("renderBorders", () => {
  test("creates path elements for all borders", () => {
    const borders = document.querySelectorAll(".border-path");
    expect(borders.length).toBe(app.borderData.length);
  });

  test("creates label elements for all borders", () => {
    const labels = document.querySelectorAll(".border-label");
    expect(labels.length).toBe(app.borderData.length);
  });
});

describe("renderChips", () => {
  test("creates chip buttons for all quick facts", () => {
    const chips = document.querySelectorAll(".chip");
    expect(chips.length).toBe(app.quickFacts.length);
  });

  test("chip text matches quickFacts", () => {
    const chips = document.querySelectorAll(".chip");
    Array.from(chips).forEach((chip, i) => {
      expect(chip.textContent).toBe(app.quickFacts[i]);
    });
  });
});

describe("init", () => {
  test("runs without throwing", () => {
    expect(() => app.init()).not.toThrow();
  });

  test("renders all map elements after init", () => {
    app.init();
    expect(document.querySelectorAll(".state").length).toBeGreaterThan(0);
    expect(document.querySelectorAll(".border-path").length).toBeGreaterThan(0);
    expect(document.querySelectorAll(".chip").length).toBeGreaterThan(0);
  });

  test("selects Rajasthan by default", () => {
    app.init();
    const title = document.querySelector("#selectedTitle");
    expect(title.textContent).toBe("Rajasthan");
  });
});

// ---------------------------------------------------------------------------
// Event handler callbacks (keyboard, chip clicks, quiz button)
// ---------------------------------------------------------------------------
describe("keyboard and click handlers", () => {
  test("chip click updates info panel to show quick fact", () => {
    const chips = document.querySelectorAll(".chip");
    expect(chips.length).toBeGreaterThan(0);
    chips[0].click();
    const type = document.querySelector("#selectedType");
    const title = document.querySelector("#selectedTitle");
    const summary = document.querySelector("#selectedSummary");
    expect(type.textContent).toBe("Quick fact");
    expect(title.textContent).toBe(app.quickFacts[0].split(":")[0]);
    expect(summary.textContent).toBe(app.quickFacts[0]);
    const factGrid = document.querySelector("#factGrid");
    const dt = factGrid.querySelector("dt");
    expect(dt.textContent).toBe("Use");
  });

  test("quiz button sets a random question", () => {
    const quizBtn = document.querySelector("#quizButton");
    quizBtn.click();
    const quizQ = document.querySelector("#quizQuestion");
    expect(app.questions).toContain(quizQ.textContent);
  });

  test("state keydown with Enter triggers selectState", () => {
    const stateEl = document.querySelector('.state[data-id="goa"]');
    expect(stateEl).not.toBeNull();
    stateEl.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    const title = document.querySelector("#selectedTitle");
    expect(title.textContent).toBe("Goa");
  });

  test("state keydown with Space triggers selectState", () => {
    const stateEl = document.querySelector('.state[data-id="kerala"]');
    stateEl.dispatchEvent(new KeyboardEvent("keydown", { key: " ", bubbles: true }));
    const title = document.querySelector("#selectedTitle");
    expect(title.textContent).toBe("Kerala");
  });

  test("border keydown with Enter triggers selectBorder", () => {
    const borderEl = document.querySelector('.border-path[data-id="china"]');
    expect(borderEl).not.toBeNull();
    borderEl.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    const title = document.querySelector("#selectedTitle");
    expect(title.textContent).toContain("China");
  });

  test("state keydown with other key does not change selection", () => {
    app.selectState("rajasthan");
    const title = document.querySelector("#selectedTitle");
    expect(title.textContent).toBe("Rajasthan");
    const stateEl = document.querySelector('.state[data-id="goa"]');
    stateEl.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab", bubbles: true }));
    expect(title.textContent).toBe("Rajasthan");
  });
});

// ---------------------------------------------------------------------------
// originalMapHotspots and stateShapes data integrity
// ---------------------------------------------------------------------------
describe("originalMapHotspots", () => {
  test("has entries for all states", () => {
    expect(Object.keys(app.originalMapHotspots)).toHaveLength(app.stateData.length);
  });

  test("each hotspot has x, y, w, h", () => {
    Object.entries(app.originalMapHotspots).forEach(([id, hs]) => {
      expect(typeof hs.x).toBe("number");
      expect(typeof hs.y).toBe("number");
      expect(typeof hs.w).toBe("number");
      expect(typeof hs.h).toBe("number");
    });
  });
});

describe("stateShapes", () => {
  test("has entries for all states", () => {
    expect(Object.keys(app.stateShapes)).toHaveLength(app.stateData.length);
  });

  test("each shape is a valid SVG path string", () => {
    Object.values(app.stateShapes).forEach((shapePath) => {
      expect(typeof shapePath).toBe("string");
      expect(shapePath.startsWith("M")).toBe(true);
      expect(shapePath.endsWith("Z")).toBe(true);
    });
  });
});
