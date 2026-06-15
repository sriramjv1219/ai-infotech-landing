import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

enum ProService {
  YES = 1,
  NO = 0,
}
interface ServiceProps {
  title: string;
  pro: ProService;
  description: string;
}
const serviceList: ServiceProps[] = [
  // {
  //   title: "Product Development",
  //   description:
  //     "Design and build modern digital products with scalable architecture and exceptional user experience.",
  //   pro: 0,
  // },
  // {
  //   title: "Data Analytics",
  //   description:
  //     "Unlock the full potential of your data with our comprehensive data analytics services, including data engineering, business intelligence and AI-driven insights.",
  //   pro: 0,
  // },
  {
    title: "Data Engineering",
    description:
      "Unlock the full potential of your data with our comprehensive data engineering services, including data integration, ETL processes, and data pipeline optimization.",
    pro: 0,
  },
  {
    title: "Data Science",
    description:
      "Leverage advanced analytics and machine learning techniques to extract actionable insights from your data, driving informed business decisions.",
    pro: 0,
  },
  {
    title: "IT Consulting Services",
    description:
      "Provide expert guidance and strategic insights to help businesses optimize their IT infrastructure, streamline operations and achieve their technology goals.",
    pro: 0,
  },
  {
    title: "Software Development",
    description:
      "Design and build modern digital products with scalable architecture and exceptional user experience.",
    pro: 0,
  },
  {
    title: "DevOps",
    description:
      "Implement and manage continuous integration and continuous delivery (CI/CD) pipelines, ensuring efficient and reliable software delivery.",
    pro: 0,
  },
  {
    title: "Quality Assurance",
    description:
      "Ensure the highest quality standards for your software through rigorous testing, automated test frameworks, and continuous quality improvement processes.",
    pro: 0,
  },
];

export const ServicesSection = () => {
  return (
    <section id="services" className="container py-24 sm:py-32">
      <h2 className="text-lg text-primary text-center mb-2 tracking-wider">
        Services
      </h2>

      <h2 className="text-3xl md:text-4xl text-center font-bold mb-4">
        Technology Services Built Around Business Outcomes
      </h2>
      <h3 className="md:w-1/2 mx-auto text-xl text-center text-muted-foreground mb-8">
      Whether you&apos;re launching a new product, modernizing operations, or leveraging data for growth, our services are designed to deliver measurable business impact.
       {/* From consulting and product engineering to dedicated delivery and long-term support, AI Infotech provides end-to-end technology services that help businesses innovate faster, operate efficiently, and build scalable digital solutions. */}
      </h3>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"></div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-4 w-full lg:w-[60%] mx-auto">
        {serviceList.map(({ title, description, pro }) => (
          <Card
            key={title}
            className="bg-muted/60 dark:bg-card h-full relative"
          >
            <CardHeader>
              <CardTitle>{title}</CardTitle>
              <CardDescription>{description}</CardDescription>
            </CardHeader>
            {/* <Badge
              data-pro={ProService.YES === pro}
              variant="secondary"
              className="absolute -top-2 -right-3 data-[pro=false]:hidden"
            >
              PRO
            </Badge> */}
          </Card>
        ))}
      </div>
    </section>
  );
};
