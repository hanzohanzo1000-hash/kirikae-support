import Image from "next/image";

type SectionImageProps = {
  src: string;
  alt: string;
  priority?: boolean;
};

export default function SectionImage({
  src,
  alt,
  priority = false,
}: SectionImageProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-sky-100 bg-sky-50/80 shadow-sm">
      <Image
        src={src}
        alt={alt}
        width={400}
        height={240}
        priority={priority}
        className="h-auto w-full"
      />
    </div>
  );
}
