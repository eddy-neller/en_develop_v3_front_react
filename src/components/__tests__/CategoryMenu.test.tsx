import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CategoryMenu from "@/components/CategoryMenu";
import mockShopCategories from "@/features/Shop/__tests__/fixtures/categories.json";
import rawTranslatedCategories from "@/features/Shop/__tests__/fixtures/categories-fr.json";
import rawChildCategories from "@/features/Shop/__tests__/fixtures/categories-children.json";
import rawTranslatedChildCategories from "@/features/Shop/__tests__/fixtures/categories-children-fr.json";
import type { ShopCategorySummary } from "@/features/Shop/types/catalog";
import { renderComponentQuery } from "@/lib/utils/tests/renderComponent";

const mockRawCategories = vi.fn<() => ShopCategorySummary[]>();
const mockGetCategoryChildren = vi.fn();
const onSelectCategory = vi.fn();
const countProducts = (category: ShopCategorySummary) => category.nbProduct;

describe("CategoryMenu", () => {
  const shopCategories: ShopCategorySummary[] = mockShopCategories;
  const translatedCategories = rawTranslatedCategories as ShopCategorySummary[];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  const setup = (selectedCategoryId: string | null = null) => {
    mockRawCategories.mockReturnValue(shopCategories);

    renderComponentQuery(
      <CategoryMenu
        rawCategories={mockRawCategories()}
        getCategoryChildren={mockGetCategoryChildren}
        getCount={countProducts}
        selectedCategoryId={selectedCategoryId}
        onSelectCategory={onSelectCategory}
      />
    );
  };

  it("renders the gallery categories menu", async () => {
    setup();

    await waitFor(() => {
      const menuContainer = screen.getByRole("list", {
        name: /tree category menu/i,
      });
      expect(menuContainer).toBeInTheDocument();
    });

    expect(
      screen.getByRole("button", { name: "Cremin PLC" })
    ).toBeInTheDocument();
    // Un titre long est raccourci à l'affichage, donc dans le nom aussi.
    expect(
      screen.getByRole("button", { name: /^Hodkiewicz, DuBuque/ })
    ).toBeInTheDocument();
  });

  it("handles category selection", async () => {
    setup();

    const category = screen.getByRole("button", {
      name: shopCategories[0].title,
    });

    await userEvent.click(category);

    await waitFor(() => {
      expect(onSelectCategory).toHaveBeenCalledWith(shopCategories[0].id);
    });
  });

  it("renders the active state if category id matches selectedCategoryId", async () => {
    setup(shopCategories[0].id);

    const category = screen.getByRole("button", {
      name: shopCategories[0].title,
    });
    expect(category).toHaveAttribute("aria-current", "true");
  });

  it("loads and renders child categories when a category is expanded once", async () => {
    const parentCategory = shopCategories[0];
    const childCategories = rawChildCategories as ShopCategorySummary[];

    mockGetCategoryChildren.mockResolvedValue(childCategories);
    setup();

    const expandButton = screen.getByRole("button", {
      name: `Expand category ${parentCategory.title}`,
    });

    await userEvent.click(expandButton);

    await waitFor(() => {
      expect(mockGetCategoryChildren).toHaveBeenCalledWith(parentCategory.id);
      expect(
        screen.getByRole("button", { name: "Alpha Accessories" })
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Zulu Cases" })
      ).toBeInTheDocument();
    });

    const alphaCategory = screen.getByRole("button", {
      name: "Alpha Accessories",
    });
    const zuluCategory = screen.getByRole("button", {
      name: "Zulu Cases",
    });

    expect(alphaCategory).toHaveTextContent("Alpha Accessories");
    expect(zuluCategory).toHaveTextContent("Zulu Cases");
    expect(screen.getByText("3")).toBeInTheDocument();
    expect(screen.getByText("9")).toBeInTheDocument();
    await userEvent.click(
      screen.getByRole("button", {
        name: `Expand category ${parentCategory.title}`,
      })
    );
    await userEvent.click(
      screen.getByRole("button", {
        name: `Expand category ${parentCategory.title}`,
      })
    );

    expect(mockGetCategoryChildren).toHaveBeenCalledTimes(1);
    expect(
      screen.getByRole("button", {
        name: "Expand category Zulu Cases",
      })
    ).toBeInTheDocument();
  });

  it("should list the categories with children first, then by title", async () => {
    const user = userEvent.setup();
    // Alpha, sans enfants, arrive en premier : le tri doit le faire passer après.
    mockGetCategoryChildren.mockResolvedValue(
      [...rawChildCategories].reverse()
    );
    setup();

    await user.click(
      screen.getByRole("button", {
        name: `Expand category ${shopCategories[0].title}`,
      })
    );

    const childList = await screen.findByRole("list", { name: "" });
    const titles = within(childList)
      .getAllByRole("button", { name: /^(?!expand)/i })
      .map((button) => button.textContent);
    expect(titles).toEqual(["Zulu Cases", "Alpha Accessories"]);
  });

  it("should hide the child categories when the category is collapsed", async () => {
    const user = userEvent.setup();
    mockGetCategoryChildren.mockResolvedValue(rawChildCategories);
    setup();
    const toggle = () =>
      user.click(
        screen.getByRole("button", {
          name: `Expand category ${shopCategories[0].title}`,
        })
      );

    const expandButton = screen.getByRole("button", {
      name: `Expand category ${shopCategories[0].title}`,
    });
    expect(expandButton).toHaveAttribute("aria-expanded", "false");

    await toggle();
    expect(expandButton).toHaveAttribute("aria-expanded", "true");
    expect(
      await screen.findByRole("button", {
        name: "Alpha Accessories",
      })
    ).toBeInTheDocument();

    await toggle();
    expect(
      screen.queryByRole("button", { name: "Alpha Accessories" })
    ).not.toBeInTheDocument();
  });

  it("should label only the root list of the tree", async () => {
    const user = userEvent.setup();
    mockGetCategoryChildren.mockResolvedValue(rawChildCategories);
    setup();

    await user.click(
      screen.getByRole("button", {
        name: `Expand category ${shopCategories[0].title}`,
      })
    );
    await screen.findByRole("button", { name: "Alpha Accessories" });

    expect(
      screen.getAllByRole("list", { name: /tree category menu/i })
    ).toHaveLength(1);
  });

  // Changement de langue : la requête renvoie un nouveau tableau de catégories.
  it("should reload child categories after the categories are refreshed", async () => {
    const user = userEvent.setup();
    const parent = shopCategories[0];
    const translatedParent = translatedCategories[0];
    mockGetCategoryChildren
      .mockResolvedValueOnce(rawChildCategories)
      .mockResolvedValueOnce(rawTranslatedChildCategories);

    const { rerender } = renderComponentQuery(
      <CategoryMenu
        rawCategories={shopCategories}
        getCategoryChildren={mockGetCategoryChildren}
        getCount={countProducts}
        selectedCategoryId={null}
        onSelectCategory={onSelectCategory}
      />
    );
    const expand = ({ title }: ShopCategorySummary) =>
      user.click(
        screen.getByRole("button", { name: `Expand category ${title}` })
      );
    const findFirst = ([{ title }]: { title: string }[]) =>
      screen.findByRole("button", { name: title });

    await expand(parent);
    expect(await findFirst(rawChildCategories)).toBeInTheDocument();

    rerender(
      <CategoryMenu
        rawCategories={translatedCategories}
        getCategoryChildren={mockGetCategoryChildren}
        getCount={countProducts}
        selectedCategoryId={null}
        onSelectCategory={onSelectCategory}
      />
    );

    expect(await screen.findByText(translatedParent.title)).toBeInTheDocument();
    await expand(translatedParent);

    expect(await findFirst(rawTranslatedChildCategories)).toBeInTheDocument();
    expect(mockGetCategoryChildren).toHaveBeenCalledTimes(2);
  });
});
