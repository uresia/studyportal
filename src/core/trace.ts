export const algorithms: Record<
  string,
  { name: string; input: string; target?: number; code: string }
> = {
  arrays: {
    name: "Find a pair with a hash map",
    input: "5, 2, 7, 4",
    target: 12,
    code: `def find_pair(a, target):
    seen = {}
    for i, x in enumerate(a):
        if target - x in seen:
            return [seen[target - x], i]
        seen[x] = i
    return []`,
  },
  pointers: {
    name: "Find a pair in sorted order",
    input: "1, 3, 4, 6, 10",
    target: 9,
    code: `def find_pair(a, target):
    l, r = 0, len(a) - 1
    while l < r:
        total = a[l] + a[r]
        if total == target:
            return [l, r]
        if total < target:
            l += 1
        else:
            r -= 1
    return []`,
  },
  binary: {
    name: "Find the first match",
    input: "1, 4, 4, 4, 8",
    target: 4,
    code: `def first(a, target):
    lo, hi = 0, len(a)
    while lo < hi:
        mid = (lo + hi) // 2
        if a[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo if lo < len(a) and a[lo] == target else -1`,
  },
  window: {
    name: "Maximum window sum",
    input: "4, -1, 2, 7, 0",
    target: 3,
    code: `def max_window(a, k):
    if k < 1 or k > len(a):
        raise ValueError("Invalid width")
    total = sum(a[i] for i in range(k))
    best = total
    for r in range(k, len(a)):
        total += a[r] - a[r - k]
        best = max(best, total)
    return best`,
  },
  stack: {
    name: "Match the brackets",
    input: "([])",
    code: `def valid(text):
    stack = []
    pairs = {')':'(', ']':'[', '}':'{'}
    for ch in text:
        if ch in '([{':
            stack.append(ch)
        elif not stack or stack.pop() != pairs[ch]:
            return False
    return not stack`,
  },
};
export type Step = {
  marks: Record<number, string>;
  detail: string;
  test: string;
  action: string;
  line: number;
  end?: boolean;
};
export function trace(id: string, raw: string, target: number) {
  const steps: Step[] = [];
  const add = (
    marks: Step["marks"],
    detail: string,
    test: string,
    action: string,
    line: number,
    end = false,
  ) => {
    steps.push({ marks, detail, test, action, line, end });
  };
  if (id === "stack") {
    const a = raw.split(""),
      stack: string[] = [];
    if (!/^[\[\](){}]{0,20}$/.test(raw))
      throw Error("Enter up to 20 brackets using ( ), [ ] or { }.");
    for (const [i, ch] of a.entries()) {
      const idx = ")]}".indexOf(ch);
      const ok = idx < 0 || stack.at(-1) === "([{"[idx];
      const detail =
        "Stack before reading " + ch + "  →  " + (stack.join(" ") || "empty");
      add(
        { [i]: "↑" },
        detail,
        idx < 0 ? "Opener" : ok ? "Match" : "Mismatch",
        idx < 0 ? "Push " + ch : ok ? "Pop " + stack.at(-1) : "Invalid",
        idx < 0 ? 6 : ok ? 7 : 8,
        !ok,
      );
      if (!ok) return { cells: a, steps };
      if (idx < 0) stack.push(ch);
      else stack.pop();
    }
    add(
      {},
      stack.length
        ? "Unclosed brackets remain."
        : "Every opener has a matching closer.",
      "End",
      stack.length ? "Invalid" : "Valid",
      9,
      true,
    );
    return { cells: a, steps };
  }
  const cells = raw.trim() ? raw.trim().split(/,\s*|\s+/) : [];
  if (cells.length > 20 || cells.some((x) => !/^[-+]?\d{1,7}$/.test(x)))
    throw Error(
      "Enter up to 20 whole numbers of at most seven digits, separated by commas.",
    );
  if (!Number.isSafeInteger(target) || Math.abs(target) > 1e9)
    throw Error("Enter a whole number between −1 billion and 1 billion.");
  const a = cells.map(Number);
  if (
    ["binary", "pointers"].includes(id) &&
    a.some((x, i) => i && x < a[i - 1])
  )
    throw Error(
      "This search needs a sorted array. Put the numbers in ascending order.",
    );
  if (id === "pointers") {
    let l = 0,
      r = a.length - 1;
    while (l < r) {
      const sum = a[l] + a[r],
        match = sum === target;
      add(
        { [l]: "L", [r]: "R" },
        `${a[l]} + ${a[r]} = ${sum}`,
        match ? "On target" : sum < target ? "Too small" : "Too large",
        match
          ? `Return [${l}, ${r}]`
          : sum < target
            ? "Move L right"
            : "Move R left",
        match ? 6 : sum < target ? 8 : 10,
        match,
      );
      if (match) break;
      if (sum < target) l++;
      else r--;
    }
    if (l >= r)
      add({}, "No distinct positions remain.", "End", "No pair", 11, true);
  }
  if (id === "arrays") {
    const seen = new Map<number, number>();
    for (const [i, x] of a.entries()) {
      const j = seen.get(target - x);
      add(
        { [i]: "i", ...(j === undefined ? {} : { [j]: "match" }) },
        "Seen values  →  " + ([...seen.keys()].join(", ") || "empty"),
        `Need ${target - x}`,
        j !== undefined ? `Return [${j}, ${i}]` : `Store ${x} → ${i}`,
        j === undefined ? 6 : 5,
        j !== undefined,
      );
      if (j !== undefined) break;
      seen.set(x, i);
    }
    if (!steps.at(-1)?.end)
      add({}, "No complement appeared.", "End", "No pair", 7, true);
  }
  if (id === "binary") {
    let l = 0,
      r = a.length;
    while (l < r) {
      const m = Math.floor((l + r) / 2);
      add(
        { [m]: "mid" },
        `Search interval [${l}, ${r})`,
        a[m] < target ? `${a[m]} < ${target}` : `${a[m]} ≥ ${target}`,
        a[m] < target ? `lo = ${m + 1}` : `hi = ${m}`,
        a[m] < target ? 6 : 8,
      );
      if (a[m] < target) l = m + 1;
      else r = m;
    }
    add(
      a[l] === target ? { [l]: "first" } : {},
      `The interval closed at ${l}.`,
      "Check value",
      a[l] === target ? "Return " + l : "Return −1",
      9,
      true,
    );
  }
  if (id === "window") {
    if (target < 1 || target > a.length)
      throw Error("Width must be between 1 and the length of the array.");
    let best = -Infinity,
      total = 0;
    a.forEach((x, i) => {
      total += x - (i >= target ? a[i - target] : 0);
      if (i < target - 1) return;
      best = Math.max(total, best);
      const marks: Step["marks"] = {};
      for (let j = i - target + 1; j <= i; j++) marks[j] = "•";
      add(
        marks,
        i >= target
          ? `Add ${x} and subtract ${a[i - target]}.`
          : "Sum the first window.",
        `Sum ${total}`,
        `Best ${best}`,
        i === target - 1 ? 5 : 8,
      );
    });
    add({}, "All windows checked.", "End", "Return " + best, 9, true);
  }
  return { cells: a.map(String), steps };
}
