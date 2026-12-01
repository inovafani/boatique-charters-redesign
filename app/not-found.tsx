import { Button } from "@/components/ds";
import { PageHero } from "@/components/PageHero";
import { IMG } from "@/lib/content";

export default function NotFound() {
  return (
    <main>
      <PageHero title="This anchorage isn’t on the chart." img={IMG.triton} lede="The page you’re looking for has moved or no longer exists.">
        <Button variant="white" size="touch" href="/">Back to home →</Button>
        <Button variant="ghostDark" size="touch" href="/destinations/">Destinations</Button>
      </PageHero>
    </main>
  );
}
