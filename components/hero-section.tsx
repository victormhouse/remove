"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Upload, Download, Sparkles } from "lucide-react"

export default function HeroSection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [processedImage, setProcessedImage] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const processImage = async (imageData: string) => {
    setIsProcessing(true)
    setError(null)
    setProcessedImage(null)

    try {
      const response = await fetch('/api/remove-bg', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ image: imageData }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || '处理图片失败')
      }

      setProcessedImage(data.processedImage)
    } catch (err) {
      console.error('处理图片错误:', err)
      setError(err instanceof Error ? err.message : '处理图片时出错')
    } finally {
      setIsProcessing(false)
    }
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const result = reader.result as string
        setSelectedImage(result)
        processImage(result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const result = reader.result as string
        setSelectedImage(result)
        processImage(result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleDownload = () => {
    if (!processedImage) return

    const link = document.createElement('a')
    link.href = processedImage
    link.download = `removed-watermark-${Date.now()}.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleReset = () => {
    setSelectedImage(null)
    setProcessedImage(null)
    setError(null)
  }

  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-sm font-medium text-accent mb-6">
            <Sparkles className="h-4 w-4" />
            <span>AI 智能去水印</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-balance mb-6">
            一键去除图片水印
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground text-balance leading-relaxed">
            100% 自动化，完全免费。使用 AI 技术精准去除照片、产品图、证件照等各类图片上的水印，一键搞定。
          </p>
        </div>

        <Card className="mx-auto max-w-4xl p-8 md:p-12">
          <div
            className={`relative border-2 border-dashed rounded-xl transition-colors ${
              isDragging ? "border-primary bg-primary/5" : "border-border"
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            {!selectedImage ? (
              <div className="flex flex-col items-center justify-center py-16 px-4">
                <div className="rounded-full bg-primary/10 p-4 mb-4">
                  <Upload className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">上传图片以去除水印</h3>
                <p className="text-sm text-muted-foreground mb-6 text-center">
                  拖拽图片到此处，或点击按钮选择文件
                </p>
                <Button size="lg" className="cursor-pointer" asChild>
                  <label htmlFor="image-upload">
                    选择图片
                  </label>
                </Button>
                <input
                  id="image-upload"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                />
                <p className="text-xs text-muted-foreground mt-4">Supports: JPG, PNG, WEBP (max 10MB)</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-4 p-6">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">原图 (Original)</p>
                  <div className="relative aspect-square rounded-lg overflow-hidden bg-muted">
                    <img
                      src={selectedImage}
                      alt="Original"
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">处理后 (Processed)</p>
                  <div className="relative aspect-square rounded-lg overflow-hidden bg-muted flex items-center justify-center">
                    {isProcessing ? (
                      <div className="text-center">
                        <Sparkles className="h-8 w-8 text-primary mx-auto mb-2 animate-pulse" />
                        <p className="text-sm text-muted-foreground">正在处理中...</p>
                      </div>
                    ) : error ? (
                      <div className="text-center p-4">
                        <p className="text-sm text-destructive mb-2">❌ {error}</p>
                        <Button size="sm" variant="outline" onClick={() => processImage(selectedImage)}>
                          重试
                        </Button>
                      </div>
                    ) : processedImage ? (
                      <img
                        src={processedImage}
                        alt="Processed"
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <div className="text-center">
                        <p className="text-sm text-muted-foreground">等待处理...</p>
                      </div>
                    )}
                  </div>
                </div>
                <div className="md:col-span-2 flex gap-3 justify-center mt-4">
                  <Button variant="outline" onClick={handleReset}>
                    重新上传
                  </Button>
                  <Button 
                    onClick={handleDownload}
                    disabled={!processedImage || isProcessing}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    下载图片
                  </Button>
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>
    </section>
  )
}
