import { Card } from "@/components/ui/card"
import { Zap, Shield, Layers, Cpu, Download, Sparkles } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "5 秒极速处理",
    description: "闪电般的 AI 技术，仅需 5 秒即可精准去除图片水印",
  },
  {
    icon: Cpu,
    title: "先进 AI 技术",
    description: "最先进的机器学习算法，提供专业级去水印效果",
  },
  {
    icon: Layers,
    title: "高质量输出",
    description: "完美保留图片细节，精准修复水印区域，效果自然无痕迹",
  },
  {
    icon: Shield,
    title: "安全且私密",
    description: "您的图片安全加密处理，24 小时后自动删除，保护隐私",
  },
  {
    icon: Download,
    title: "多种格式支持",
    description: "支持下载 PNG 透明背景或 JPG 自定义背景色",
  },
  {
    icon: Sparkles,
    title: "批量处理",
    description: "一次性去除多张图片水印，节省宝贵时间",
  },
]

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">强大功能</h2>
          <p className="text-lg text-muted-foreground text-balance">
            专业去水印所需的一切功能
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <div className="rounded-lg bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
