import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import ButtonLink from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container className="py-32 text-center">
      <Eyebrow>Error 404</Eyebrow>
      <h1 className="mt-4 text-[44px] font-semibold leading-[1.05] tracking-display sm:text-[58px]">
        Nothing here.
        <br />
        <span className="text-zinc-500">Let’s get you back.</span>
      </h1>
      <div className="mt-10 flex justify-center gap-4">
        <ButtonLink href="/">Go home</ButtonLink>
        <ButtonLink href="/archive" variant="outline">
          Browse the archive
        </ButtonLink>
      </div>
    </Container>
  );
}
