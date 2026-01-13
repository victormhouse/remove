import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "张莉",
    role: "电商运营经理",
    company: "时尚购物",
    avatar: "/professional-woman-headshot.png",
    content:
      "这个工具为我们节省了无数时间！我们每天处理数百张产品照片，去水印质量始终如一，非常出色。",
    rating: 5,
  },
  {
    name: "陈明",
    role: "自由设计师",
    company: "设计工作室",
    avatar: "/man-professional-headshot-asian.jpg",
    content:
      "作为设计师，我需要精确的处理效果。这个 AI 能完美处理复杂细节，强烈推荐！",
    rating: 5,
  },
  {
    name: "王晓雯",
    role: "社交媒体经理",
    company: "品牌代理",
    avatar: "/latina-professional-headshot.png",
    content:
      "改变了我们社交媒体内容的制作方式。快速、简单，效果每次都很专业。",
    rating: 5,
  },
  {
    name: "刘建国",
    role: "市场总监",
    company: "科技创业公司",
    avatar: "/professional-man-headshot.png",
    content:
      "我们试过很多工具，但这个是迄今为止最好的。速度和准确性无与伦比，物超所值！",
    rating: 5,
  },
  {
    name: "李婷婷",
    role: "摄影师",
    company: "人像摄影工作室",
    avatar: "/woman-professional-headshot-photographer.jpg",
    content:
      "完美融入我的人像编辑工作流程。为我节省了数小时的手动选择工作。质量令人难以置信！",
    rating: 5,
  },
  {
    name: "赵强",
    role: "内容创作者",
    company: "自媒体频道",
    avatar: "/man-casual-headshot-creator.jpg",
    content:
      "我用它处理所有视频缩略图和社交媒体帖子。超快速，效果总是干净专业。",
    rating: 5,
  },
]

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">深受用户信赖</h2>
          <p className="text-lg text-muted-foreground text-balance">
            看看我们的用户如何评价他们的体验
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-sm leading-relaxed mb-6">{testimonial.content}</p>
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.name} />
                  <AvatarFallback>
                    {testimonial.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-sm">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
