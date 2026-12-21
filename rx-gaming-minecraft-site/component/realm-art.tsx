import Image, { type ImageProps } from "next/image";

type RealmArtProps = {
  id: string;
  src: ImageProps["src"];
  sizes: string;
};

export default function RealmArt({ id, src, sizes }: RealmArtProps) {
  // The Insanecraft wordmark sits against the top edge of its banner.
  const position = id === "insanecraft" ? "object-top" : "object-center";
  return <div className="relative aspect-[2.05/1] overflow-hidden border-b border-line">
    <Image src={src || "/header.png"} alt="" fill sizes={sizes}
      className={`object-cover ${position} transition-transform duration-500 group-hover:scale-[1.025]`} />
  </div>;
}
