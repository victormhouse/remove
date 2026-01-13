import { Card } from "@/components/ui/card"

const examples = [
  {
    category: "人物照片",
    before: "/person-portrait-photo.jpg",
    after: "/person-portrait-transparent-background.jpg",
  },
  {
    category: "产品图片",
    before: "/product-photography-shoe.jpg",
    after: "/shoe-product-transparent-background.jpg",
  },
  {
    category: "动物照片",
    before: "/cute-dog-photo.jpg",
    after: "/cute-dog-transparent-background.jpg",
  },
  {
    category: "汽车图片",
    before: "/car-photo-side-view.jpg",
    after: "/car-transparent-background-side-view.jpg",
  },
]

export default function ExamplesSection() {
  return (
    <section id="examples" className="py-20 bg-muted/30">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">效果展示</h2>
          <p className="text-lg text-muted-foreground text-balance">
            适用于各类主题 - 人物、产品、动物等，效果完美
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {examples.map((example, index) => (
            <Card key={index} className="overflow-hidden group">
              <div className="p-4">
                <h3 className="font-semibold mb-3 text-center">{example.category}</h3>
                <div className="space-y-3">
                  <div className="relative aspect-square rounded-lg overflow-hidden bg-muted">
                    <img
                      src={example.before || "/placeholder.svg"}
                      alt={`${example.category} before`}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute top-2 left-2 bg-background/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium">
                      处理前
                    </div>
                  </div>
                  <div className="relative aspect-square rounded-lg overflow-hidden bg-gradient-to-br from-muted to-muted/50">
                    <img
                      src={example.after || "/placeholder.svg"}
                      alt={`${example.category} after`}
                      className="h-full w-full object-contain"
                    />
                    <div className="absolute top-2 left-2 bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-medium">
                      处理后
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
