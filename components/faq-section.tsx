import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "去水印功能是如何工作的？",
    answer:
      "我们的 AI 技术使用先进的机器学习算法，自动检测并智能修复水印区域。系统会实时分析图片，仅需 5 秒即可一键去除水印，效果自然无痕迹。",
  },
  {
    question: "支持哪些图片格式？",
    answer:
      "我们支持所有常见图片格式，包括 JPG、PNG、WEBP 等。您可以上传最大 10MB 的图片。输出格式为 PNG 透明背景或 JPG 自定义背景色。",
  },
  {
    question: "我的数据安全吗？",
    answer:
      "绝对安全！我们非常重视您的隐私。所有图片都通过加密连接安全处理。上传的图片会在 24 小时后自动从服务器删除。我们从不与第三方共享或出售您的数据。",
  },
  {
    question: "可以同时处理多张图片吗？",
    answer:
      "可以！我们的批量处理功能允许您同时去除多张图片的水印。这对电商商家、摄影师以及需要快速处理大量图片的用户非常实用。",
  },
  {
    question: "哪些类型的图片效果最好？",
    answer:
      "我们的 AI 对人物、产品、动物、汽车和图形对象都有出色的处理效果。它可以处理复杂细节，如头发、毛发、透明物体和精细边缘。该技术已在数百万张图片上训练，确保各类主题都有高质量效果。",
  },
  {
    question: "使用这个工具需要设计技能吗？",
    answer:
      "不需要任何设计技能！只需上传图片，我们的 AI 会自动完成所有工作。界面直观易用，无论新手还是专业人士都能轻松使用。",
  },
  {
    question: "有免费版本吗？",
    answer:
      "是的，我们提供免费版本，可以去除图片水印，但有一些限制。如需无限处理、批量操作和 API 访问，我们为个人和企业提供实惠的高级套餐。",
  },
  {
    question: "处理后的图片可以商用吗？",
    answer:
      "当然可以！您保留图片的完整权利。处理后的图片可用于任何用途，包括商业项目、社交媒体、电子商务、营销材料等。",
  },
]

export default function FAQSection() {
  return (
    <section id="faq" className="py-20">
      <div className="container mx-auto max-w-4xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">常见问题</h2>
          <p className="text-lg text-muted-foreground text-balance">
            关于去水印功能，您需要了解的一切
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
