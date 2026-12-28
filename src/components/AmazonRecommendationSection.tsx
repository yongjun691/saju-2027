"use client";

import Link from "next/link";
import Image from "next/image";
import { useId, useState } from "react";
import {
  AlarmClock, Amphora, ArrowUpRight, Bookmark, BookOpen, BottleWine, Briefcase,
  CalendarDays, CloudMoon, Coffee, CookingPot, Disc3, Feather, FlameKindling,
  Gem, Gift, HandHeart, Image as Frame, KeyRound, LampDesk, LibraryBig, MoonStar,
  NotebookPen, NotepadText, Paperclip, PenLine, Puzzle, Rabbit, Smartphone,
  Sparkles, Sprout, Star, Sun, Tags, Truck, type LucideIcon,
} from "lucide-react";
import { candidates, elements, toZodiac, type ElementName, type Product, type Zodiac } from "@/data/amazonProducts";
import { productSearch, type Market } from "@/lib/amazon";
import { verifiedPick } from "@/lib/verified-pick";
import styles from "./AmazonRecommendationSection.module.css";

const motifs: Record<string, LucideIcon> = {
  "wood-planter": Sprout, "wood-stand": Smartphone, "wood-journal": NotebookPen,
  "fire-lamp": LampDesk, "fire-sun": Sun, "fire-candles": FlameKindling,
  "earth-mug": Coffee, "earth-tray": Gem, "earth-coasters": Disc3,
  "metal-pen": PenLine, "metal-bookmark": Bookmark, "metal-tray": Paperclip,
  "water-bottle": BottleWine, "water-vase": Amphora, "water-mask": MoonStar,
  "rat-planner": CalendarDays, "ox-bookends": LibraryBig, "tiger-pouch": Briefcase,
  "rabbit-dish": Rabbit, "dragon-book": BookOpen, "snake-ring": Feather,
  "horse-tag": Tags, "sheep-throw": CloudMoon, "monkey-puzzle": Puzzle,
  "rooster-clock": AlarmClock, "dog-mugs": HandHeart, "pig-board": CookingPot,
  "gift-zodiac": KeyRound, "gift-notes": NotepadText, "gift-frame": Frame,
};
const themes: Record<ElementName, string> = {
  Wood: "A little greenery or a touch of natural grain can make a desk feel more inviting.",
  Fire: "Bring the glow of golden hour into a familiar corner of your day.",
  Earth: "Look for warm clay tones and textures that feel good in your hands.",
  Metal: "Clean lines and a hint of shine give everyday objects a little polish.",
  Water: "Deep blues and glass that catches the light echo a quiet stretch of water.",
};

type Props = {
  missingElement?: ElementName | null;
  zodiac?: string | null;
  otherMissing?: readonly ElementName[];
  pillarCount?: number;
  market?: Market | null;
  searchItems?: readonly string[];
};

const external = { target: "_blank", rel: "nofollow sponsored noopener noreferrer" } as const;
const searchIds = ["search-primary", "search-secondary", "search-tertiary"];

export function AmazonRecommendationSection({
  missingElement, zodiac, otherMissing = [], pillarCount, market, searchItems = [],
}: Props) {
  const titleId = useId();
  const sign = toZodiac(zodiac);
  const choices = elements.filter(e => e === missingElement || otherMissing.includes(e));
  const [chosen, choose] = useState<ElementName>();
  const element = chosen && choices.includes(chosen) ? chosen : missingElement ?? choices[0];
  const heading = element ? "A touch of " + element + (sign ? " for the " + sign : "")
    : sign ? "Little gifts for the " + sign : "Three ways to make it personal";
  const subheading = element ? themes[element] : sign
    ? "A nod to your birth-year animal, plus two small gifts you can make your own."
    : "Start with a small keepsake and add a detail only the two of you know.";

  return <aside className={styles.wrap} aria-labelledby={titleId} data-theme={element}>
    <div className={styles.intro}>
      <div>
        <div className={styles.eyebrow}><Gift size={15} aria-hidden/> Gift ideas
          {sign && <span> · Year of the {sign}</span>}
        </div>
        <h2 id={titleId} aria-live="polite">{heading}</h2>
        <p>{subheading}</p>
      </div>
      {sign && <Image className={styles.animal} width={88} height={88} alt=""
        src={"/images/animals/" + sign.toLowerCase() + ".webp"} />}
    </div>

    {choices.length > 1 && <div className={styles.switcher} role="group" aria-label="Choose an element">
      {choices.map(e => <button type="button" key={e} aria-pressed={element === e}
        onClick={() => choose(e)}>{e}</button>)}
    </div>}
    {choices.length > 0 && (pillarCount === 3 || pillarCount === 4) &&
      <details className={styles.why}>
        <summary>Why {element}?</summary>
        <p>{choices.join(", ")} {choices.length > 1 ? "are" : "is"} absent from the {pillarCount * 2} visible
          symbols in this reading. {pillarCount === 3 && "Your birth hour could change that. "}
          We use the elements as inspiration for colors, materials and shapes.</p>
      </details>}

    <GiftCards products={candidates(element,sign)} element={element} sign={sign}
      market={market} searchItems={searchItems} />
    <Link className={styles.browse} href={"/en/gift" + (element ? "#element-" + element.toLowerCase()
      : sign ? "#zodiac-" + sign.toLowerCase() : "")}>
      Explore the gift guide <ArrowUpRight aria-hidden size={16}/>
    </Link>
  </aside>;
}

type CardsProps = {
  products: readonly [Product, Product, Product];
  element?: ElementName | null;
  sign?: Zodiac;
  market?: Market | null;
  searchItems?: readonly string[];
  placement?: "pick" | "element" | "zodiac" | "budget";
  renderArt?: (product: Product) => React.ReactNode;
};

// Results and the gift guide share listing checks, link attributes and analytics.
export function GiftCards({
  products, element, sign, market, searchItems = [], placement = "pick", renderArt,
}: CardsProps) {
  const cards = products.map(product => ({
    product, listing: verifiedPick(product, market),
  }));
  const hasListing = cards.some(card => card.listing);
  // Preserve the quiz's existing general searches separately from editorial ideas.
  const searches = market && !hasListing
    ? [...new Set(searchItems.map(text => text.trim()).filter(Boolean))].slice(0, 3)
    : [];
  const hasLinks = hasListing || searches.length > 0;
  const tracking = {
    "data-store": market ? "amazon_" + market.country : undefined,
    "data-element": element ?? "none",
    "data-zodiac": sign ?? "none",
  };
  const contents = <>
    {hasListing && <div className={styles.notice}>Paid links · I may earn a commission on Amazon purchases.</div>}
    <div className={styles.list}>
      {cards.map(({ product, listing }, index) => {
        const Icon = motifs[product.id] ?? Gift;
        const theme = element && product.id.startsWith(element.toLowerCase() + "-");
        const label = theme ? element : product.id.startsWith("gift-") ? "Keepsake" : sign ?? "Gift idea";
        return <article className={styles.card} key={product.id}>
          <div className={styles.tile} data-kind={theme ? "theme" : "gift"} aria-hidden>
            {listing?.image
              ? <Image src={listing.image} alt="" width={88} height={88} />
              : renderArt ? renderArt(product) : <><Icon size={29} strokeWidth={1.5}/><Sparkles size={12}/></>}
          </div>
          <div className={styles.copy}>
            <span>{label}</span>
            <h3>{product.title}</h3>
            <p>{product.reason}</p>
          </div>
          {listing && <a className={styles.cta} href={listing.href} {...external} {...tracking}
            aria-label={product.cta + " for " + product.title + " (paid link)"}
            data-slot={placement + "_" + (index + 1)} data-item-id={product.id}>
            <span>{product.cta} <span className="text-xs font-normal">(paid link)</span></span>
            <ArrowUpRight size={16} aria-hidden/>
          </a>}
        </article>;
      })}
    </div>

    {market && searches.length > 0 && <div className={styles.searches}>
      <div className={styles.notice}>Search {market.host.slice(4)} for more ideas · Paid links</div>
      <div className="flex flex-wrap gap-2">
        {searches.map((item, i) => <a key={item} href={productSearch(market, item)} {...external} {...tracking}
          aria-label={"Search Amazon for " + item + " (paid link)"}
          data-slot={i === 0 ? "result" : "extra"} data-item-id={searchIds[i]}>
          {item}<ArrowUpRight aria-hidden size={16}/>
        </a>)}
      </div>
    </div>}
    {hasLinks && <div className={styles.foot}>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <span><Truck size={15} aria-hidden/>Check Prime eligibility</span>
        <span><Star size={14} aria-hidden/>See ratings on Amazon</span>
      </div>
      <p>As an Amazon Associate, I earn from qualifying purchases.{" "}
        <Link href="/en/affiliate-disclosure" className="underline underline-offset-4">Affiliate disclosure</Link></p>
    </div>}
  </>;
  if (placement === "pick") return contents;
  return <div className={styles.wrap+" "+styles.collection} data-theme={element}>{contents}</div>;
}
