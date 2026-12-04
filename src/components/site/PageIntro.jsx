export default function PageIntro({ eyebrow, title, body, children }) {
  return (
    <div className="shell pb-12 pt-[104px] lg:pb-16 lg:pt-[128px]">
      <p className="eyebrow">{eyebrow}</p>
      <div className="mt-6 flex flex-col gap-6 border-b border-border pb-10 md:flex-row md:items-end md:justify-between">
        <h1 className="max-w-[18ch] text-[clamp(2.4rem,5.6vw,4.6rem)] leading-[0.9]">{title}</h1>
        <div className="max-w-[330px]">
          {body ? <p className="text-[14px] leading-relaxed text-muted-foreground">{body}</p> : null}
          {children}
        </div>
      </div>
    </div>
  );
}