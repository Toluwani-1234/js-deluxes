import Image from "next/image";
import Link from "next/link";

type Category = {
  id: string;
  name: string;
  slug: string;
  imageUrl: string | null;
};

type CategoryCardProps = {
  category: Category;
  variant?: "hero" | "large" | "medium" | "small";
};

function CategoryCard({ category, variant = "medium" }: CategoryCardProps) {
  if (!category.imageUrl) {
    return null;
  }

  const styles = {
    hero: {
      title: "text-4xl sm:text-5xl lg:text-6xl",
      padding: "p-7 sm:p-8 lg:p-10",
      scale: "group-hover:scale-[1.04]",
    },

    large: {
      title: "text-3xl sm:text-4xl",
      padding: "p-6 sm:p-7",
      scale: "group-hover:scale-[1.05]",
    },

    medium: {
      title: "text-2xl sm:text-3xl",
      padding: "p-5 sm:p-6",
      scale: "group-hover:scale-[1.05]",
    },

    small: {
      title: "text-xl sm:text-2xl",
      padding: "p-5",
      scale: "group-hover:scale-[1.06]",
    },
  }[variant];

  return (
    <Link
      href={`/category/${category.slug}`}
      className="group relative block h-full min-h-[240px] overflow-hidden rounded-[24px] bg-sand">
      <Image
        src={category.imageUrl}
        alt={category.name}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className={`object-cover transition-transform duration-700 ease-out ${styles.scale}`}
      />

      {/* Dark cinematic gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-deep/85 via-deep/20 to-transparent" />

      {/* Hover wash */}
      <div className="absolute inset-0 bg-deep/0 transition-colors duration-500 group-hover:bg-deep/10" />

      {/* Content */}
      <div className={`absolute inset-x-0 bottom-0 ${styles.padding}`}>
        <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.28em] text-white/60">
          Explore
        </p>

        <h3
          className={`max-w-[90%] font-serif font-bold italic leading-[0.95] text-white ${styles.title}`}>
          {category.name}
        </h3>

        <div className="mt-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70 transition-all duration-300 group-hover:gap-5 group-hover:text-white">
          <span>Shop now</span>
          <span>→</span>
        </div>
      </div>
    </Link>
  );
}

export function CategoryEditorialGrid({
  categories,
}: {
  categories: Category[];
}) {
  const visible = categories.filter((category) => category.imageUrl !== null);

  if (visible.length === 0) {
    return null;
  }

  /*
   * ============================================================
   * 1 CATEGORY
   * ============================================================
   */
  if (visible.length === 1) {
    return (
      <div className="h-[420px] sm:h-[520px] lg:h-[620px]">
        <CategoryCard category={visible[0]!} variant="hero" />
      </div>
    );
  }

  /*
   * ============================================================
   * 2 CATEGORIES
   * ============================================================
   */
  if (visible.length === 2) {
    return (
      <div className="grid gap-3 md:grid-cols-[1.35fr_0.65fr]">
        <div className="h-[420px] md:h-[560px]">
          <CategoryCard category={visible[0]!} variant="hero" />
        </div>

        <div className="h-[420px] md:h-[560px]">
          <CategoryCard category={visible[1]!} variant="large" />
        </div>
      </div>
    );
  }

  /*
   * ============================================================
   * 3 CATEGORIES
   * ============================================================
   */
  if (visible.length === 3) {
    return (
      <div className="grid gap-3 md:grid-cols-[1.5fr_1fr]">
        <div className="h-[480px] md:h-[620px]">
          <CategoryCard category={visible[0]!} variant="hero" />
        </div>

        <div className="grid gap-3">
          <div className="h-[240px] md:h-[303px]">
            <CategoryCard category={visible[1]!} variant="large" />
          </div>

          <div className="h-[240px] md:h-[303px]">
            <CategoryCard category={visible[2]!} variant="large" />
          </div>
        </div>
      </div>
    );
  }

  /*
   * ============================================================
   * 4 CATEGORIES
   * ============================================================
   */
  if (visible.length === 4) {
    return (
      <div className="grid gap-3 md:grid-cols-2">
        <div className="h-[460px] md:h-[620px]">
          <CategoryCard category={visible[0]!} variant="hero" />
        </div>

        <div className="grid gap-3">
          <div className="h-[300px]">
            <CategoryCard category={visible[1]!} variant="large" />
          </div>

          <div className="grid h-[305px] grid-cols-2 gap-3">
            <CategoryCard category={visible[2]!} variant="medium" />

            <CategoryCard category={visible[3]!} variant="medium" />
          </div>
        </div>
      </div>
    );
  }

  /*
   * ============================================================
   * 5 CATEGORIES
   * ============================================================
   */
  if (visible.length === 5) {
    return (
      <div className="grid gap-3 md:grid-cols-2">
        <div className="h-[480px] md:h-[650px]">
          <CategoryCard category={visible[0]!} variant="hero" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="h-[235px] md:h-[320px]">
            <CategoryCard category={visible[1]!} variant="medium" />
          </div>

          <div className="h-[235px] md:h-[320px]">
            <CategoryCard category={visible[2]!} variant="medium" />
          </div>

          <div className="h-[235px] md:h-[320px]">
            <CategoryCard category={visible[3]!} variant="medium" />
          </div>

          <div className="h-[235px] md:h-[320px]">
            <CategoryCard category={visible[4]!} variant="medium" />
          </div>
        </div>
      </div>
    );
  }

  /*
   * ============================================================
   * 6 CATEGORIES
   * ============================================================
   */
  if (visible.length === 6) {
    return (
      <div className="grid gap-3 md:grid-cols-3">
        <div className="h-[420px] md:col-span-2 md:h-[560px]">
          <CategoryCard category={visible[0]!} variant="hero" />
        </div>

        <div className="h-[420px] md:h-[560px]">
          <CategoryCard category={visible[1]!} variant="large" />
        </div>

        {visible.slice(2).map((category) => (
          <div key={category.id} className="h-[260px] md:h-[300px]">
            <CategoryCard category={category} variant="medium" />
          </div>
        ))}
      </div>
    );
  }

  /*
   * ============================================================
   * 7 CATEGORIES
   *
   * Editorial composition:
   *
   * ┌──────────────────┬─────────────┐
   * │                  │             │
   * │     FEATURE      │   SECONDARY │
   * │                  │             │
   * ├──────────┬───────┤             │
   * │          │       │             │
   * │ SUPPORT  │ TALL  │             │
   * │          │       │             │
   * └──────────┴───────┴─────────────┘
   *
   * ┌────────────┬────────────┬────────────┐
   * │   SMALL 5  │   SMALL 6  │   SMALL 7  │
   * └────────────┴────────────┴────────────┘
   * ============================================================
   */
  if (visible.length === 7) {
    return (
      <div className="space-y-3">
        {/* Top editorial composition */}
        <div className="grid gap-3 md:grid-cols-2">
          {/* Hero */}
          <div className="h-[460px] md:h-[620px]">
            <CategoryCard category={visible[0]!} variant="hero" />
          </div>

          {/* Fashion + Lifestyle stacked — their combined height always equals the hero's */}
          <div className="grid gap-3">
            <div className="h-[300px] md:h-[304px]">
              <CategoryCard category={visible[1]!} variant="large" />
            </div>
            <div className="h-[300px] md:h-[304px]">
              <CategoryCard category={visible[4]!} variant="large" />
            </div>
          </div>
        </div>

        {/* Beauty + Accessories, full width beneath */}
        <div className="grid gap-3 md:grid-cols-2">
          <div className="h-[300px]">
            <CategoryCard category={visible[2]!} variant="medium" />
          </div>
          <div className="h-[300px]">
            <CategoryCard category={visible[3]!} variant="medium" />
          </div>
        </div>
      </div>
    );
  }

  /*
   * ============================================================
   * 8+ CATEGORIES
   *
   * Controlled bento layout.
   * ============================================================
   */
  return (
    <div className="grid gap-3 md:grid-cols-4">
      {visible.map((category, index) => {
        const position = index % 8;

        let className = "h-[260px]";
        let variant: CategoryCardProps["variant"] = "medium";

        switch (position) {
          case 0:
            className = "h-[420px] md:col-span-2 md:row-span-2 md:h-[560px]";
            variant = "hero";
            break;

          case 1:
            className = "h-[260px] md:col-span-2";
            variant = "large";
            break;

          case 2:
            className = "h-[260px] md:row-span-2 md:h-[560px]";
            variant = "large";
            break;

          case 3:
            className = "h-[260px]";
            variant = "medium";
            break;

          case 4:
            className = "h-[260px]";
            variant = "medium";
            break;

          case 5:
            className = "h-[260px] md:col-span-2";
            variant = "large";
            break;

          case 6:
            className = "h-[260px]";
            variant = "small";
            break;

          case 7:
            className = "h-[260px]";
            variant = "small";
            break;
        }

        return (
          <div key={category.id} className={className}>
            <CategoryCard category={category} variant={variant} />
          </div>
        );
      })}
    </div>
  );
}
