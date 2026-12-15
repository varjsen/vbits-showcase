import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { ProductDetails } from "@/components/ProductDetails";
import { ProductLines } from "@/components/ProductLines";
import { RequestForm } from "@/components/RequestForm";
import { requestTypes } from "@/data/products";
import { formEndpoint } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductLines />
      <ProductDetails />
      <HowItWorks />
      <RequestForm endpoint={formEndpoint} dataTypes={[...requestTypes]} />
    </>
  );
}
