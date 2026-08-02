import ModernTemplate from "./ModernTemplate";
import VibrantTemplate from "./VibrantTemplate";
import CorporateTemplate from "./CorporateTemplate";
import ElegantTemplate from "./ElegantTemplate";
import type { TemplateProps } from "./types";

const TEMPLATES: Record<string, (props: TemplateProps) => JSX.Element> = {
  modern: ModernTemplate,
  vibrant: VibrantTemplate,
  corporate: CorporateTemplate,
  elegant: ElegantTemplate,
};

export function renderTemplate(designId: string, props: TemplateProps) {
  const Template = TEMPLATES[designId] ?? ModernTemplate;
  return <Template {...props} />;
}
