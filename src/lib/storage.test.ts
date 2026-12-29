import { afterEach, describe, expect, it, vi } from "vitest";
import { loadStorage, saveStorage } from "./storage";
import { parseTheme } from "./theme";
import { storageKeys } from "../constants";
afterEach(() => vi.unstubAllGlobals());
describe("local storage protection", () => {
  it("loads missing data without creating a write", () => {
    const setItem = vi.fn();
    vi.stubGlobal("localStorage", { getItem: () => null, setItem });
    expect(loadStorage(storageKeys.theme, "dark", parseTheme).value).toBe("dark");
    expect(setItem).not.toHaveBeenCalled();
  });
  it("preserves corrupt raw data and blocks overwrite", () => {
    const setItem = vi.fn();
    vi.stubGlobal("localStorage", { getItem: () => "{broken", setItem });
    const result = loadStorage(storageKeys.theme, "dark", parseTheme);
    expect(result.blocked).toBe(true);
    expect(result.raw).toBe("{broken");
    expect(setItem).not.toHaveBeenCalled();
  });
  it("reports storage access and quota errors", () => {
    vi.stubGlobal("localStorage", {
      getItem: () => {
        throw new Error("SecurityError");
      },
      setItem: () => {
        throw new Error("QuotaExceededError");
      },
    });
    expect(loadStorage(storageKeys.theme, "dark", parseTheme).blocked).toBe(true);
    expect(() => saveStorage("key", {})).toThrow("保存できません");
  });
});
