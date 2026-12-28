import { ContentContainer } from "@/components/ui/content-container";
import { SectionNumber } from "@/components/ui/section-number";
import { TechnicalPattern } from "@/components/ui/technical-pattern";
import { TextLink } from "@/components/ui/text-link";

type DevelopmentPageProps = {
  title: string;
  eyebrow: string;
  description: string;
};

export function DevelopmentPage({
  title,
  eyebrow,
  description,
}: DevelopmentPageProps) {
  return (
    <main
      id="main-content"
      className="relative flex min-h-svh items-center overflow-hidden bg-ocean py-36 text-cloud"
    >
      <TechnicalPattern variant="grid" />
      <ContentContainer className="relative z-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-5">
              <SectionNumber value="DEV" />
              <p className="font-mono text-caption font-medium uppercase tracking-[0.18em] text-sky">
                {eyebrow}
              </p>
            </div>
            <h1 className="mt-8 max-w-[14ch] text-h1 font-medium">{title}</h1>
          </div>
          <div className="lg:col-span-4">
            <p className="max-w-[50ch] text-lead text-muted-foreground">
              {description}
            </p>
          </div>
        </div>
        <div className="mt-16 max-w-xl border-l-2 border-royal pl-5">
          <p className="text-body text-muted-foreground">
            This route is a temporary development placeholder. Content will be
            added in a later phase.
          </p>
          <TextLink href="/" className="mt-6">
            Return home
          </TextLink>
        </div>
      </ContentContainer>
    </main>
  );
}
