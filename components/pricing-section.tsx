import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Check } from "lucide-react"

const plans = [
  {
    name: "免费版",
    price: "¥0",
    period: "永久",
    description: "体验我们的服务",
    features: ["每月 5 张图片", "标准质量输出", "基础支持", "输出图片带水印"],
    cta: "立即开始",
    popular: false,
  },
  {
    name: "专业版",
    price: "¥68",
    period: "每月",
    description: "适合个人和自由职业者",
    features: [
      "每月 100 张图片",
      "高质量输出",
      "优先支持",
      "无水印输出",
      "批量处理",
      "API 访问",
    ],
    cta: "开始免费试用",
    popular: true,
  },
  {
    name: "企业版",
    price: "¥218",
    period: "每月",
    description: "适合团队和企业",
    features: [
      "无限图片处理",
      "超高清质量输出",
      "7×24 专属支持",
      "无水印输出",
      "批量处理",
      "API 访问",
      "定制集成",
      "团队管理",
    ],
    cta: "联系销售",
    popular: false,
  },
]

export default function PricingSection() {
  return (
    <section id="pricing" className="py-20 lg:py-32">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance">简单透明的价格</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            选择最适合您的套餐。所有套餐均包含强大的 AI 去水印技术。
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`relative p-8 ${plan.popular ? "border-primary shadow-lg scale-105" : "border-border"}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                  最受欢迎
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">/{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button className="w-full" variant={plan.popular ? "default" : "outline"}>
                {plan.cta}
              </Button>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center text-sm text-muted-foreground">
          <p>所有套餐均包含安全支付处理，可随时取消。</p>
        </div>
      </div>
    </section>
  )
}
