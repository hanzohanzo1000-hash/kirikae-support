import LineButton from "./LineButton";
import SectionImage from "./SectionImage";

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-sky-50 to-white px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8">
          <SectionImage
            src="/tenshoku/hero.png"
            alt="20代向けキャリア相談のイメージ"
            priority
          />
        </div>
        <div className="text-center">
          <p className="mb-4 inline-block rounded-full bg-sky-100 px-4 py-1.5 text-sm font-semibold text-sky-700">
            20代向けキャリア支援
          </p>
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-slate-800 sm:text-4xl lg:text-5xl">
            自分に合った仕事、
            <span className="text-sky-500">一緒に見つけませんか？</span>
          </h1>
          <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
            向いている仕事がわからない、給与を上げたい、転職が初めてで不安…。
            そんな20代の方のキャリア選択を、無料でサポートします。
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <LineButton size="lg" label="LINEで無料相談する" />
          </div>
          <p className="mt-4 text-sm text-slate-500">
            相談無料・面談も無料・しつこい勧誘なし
          </p>
        </div>
      </div>
    </section>
  );
}
