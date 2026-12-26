import {
  isPastLastPage,
  pageSearch,
  readPageParamOrLast,
} from "@/lib/utils/pageParam";

describe("pageSearch", () => {
  it("should add the page past the first one", () => {
    expect(pageSearch(2)).toBe("?page=2");
  });

  it("should add nothing for the first page", () => {
    expect(pageSearch(1)).toBe("");
    expect(pageSearch(0)).toBe("");
  });
});

describe("readPageParamOrLast", () => {
  const read = (search: string, total: number) =>
    readPageParamOrLast(new URLSearchParams(search), total, 6);

  it("should turn « last » into the last page of the list", () => {
    expect(read("page=last", 19)).toBe(4);
    expect(read("page=last", 18)).toBe(3);
    expect(read("page=last", 0)).toBe(1);
  });

  it("should read any other page as usual", () => {
    expect(read("page=2", 19)).toBe(2);
    expect(read("page=first", 19)).toBe(1);
    expect(read("", 19)).toBe(1);
  });
});

describe("isPastLastPage", () => {
  it("should tell a page past the last one", () => {
    expect(isPastLastPage(3, 2)).toBe(true);
    expect(isPastLastPage(2, 2)).toBe(false);
  });

  it("should accept the first page of an empty list", () => {
    expect(isPastLastPage(1, 0)).toBe(false);
    expect(isPastLastPage(2, 0)).toBe(true);
  });
});
