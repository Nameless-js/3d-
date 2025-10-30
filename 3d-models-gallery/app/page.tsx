"use client"

import { useState } from "react"
import { modelsData } from "@/lib/data"
import { Button } from "@/components/ui/button"

type SortType = "newest" | "popular" | "topRated"

export default function ModelsGallery() {
  const [selectedModel, setSelectedModel] = useState<number | null>(null)
  const [sortBy, setSortBy] = useState<SortType>("newest")

  const sortedModels = [...modelsData].sort((a, b) => {
    if (sortBy === "newest") {
      return new Date(b.date).getTime() - new Date(a.date).getTime()
    } else if (sortBy === "popular") {
      return b.downloads - a.downloads
    } else {
      return b.rating - a.rating
    }
  })

  if (selectedModel !== null) {
    const model = modelsData.find((m) => m.id === selectedModel)
    if (!model) return null

    return (
      <div className="min-h-screen bg-background p-8">
        <Button variant="ghost" onClick={() => setSelectedModel(null)} className="mb-6">
          ← Назад к списку
        </Button>

        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">{model.name}</h1>
          <p className="text-muted-foreground mb-2">Автор: {model.author}</p>
          <p className="text-muted-foreground mb-6">
            Рейтинг: {model.rating}/5 ⭐ | Скачиваний: {model.downloads}
          </p>

          <div className="bg-card border rounded-lg p-8 mb-6">
            <model-viewer
              src={model.modelUrl}
              alt={model.name}
              auto-rotate
              camera-controls
              style={{ width: "100%", height: "500px" }}
            />
          </div>

          <div className="bg-card border rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-4">Описание</h2>
            <p className="text-foreground leading-relaxed">{model.description}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-8 py-4">
          <h1 className="text-3xl font-bold mb-4">3D Модели</h1>
          <div className="flex gap-2">
            <Button variant={sortBy === "newest" ? "default" : "ghost"} onClick={() => setSortBy("newest")} size="sm">
              Новые
            </Button>
            <Button variant={sortBy === "popular" ? "default" : "ghost"} onClick={() => setSortBy("popular")} size="sm">
              Популярные
            </Button>
            <Button
              variant={sortBy === "topRated" ? "default" : "ghost"}
              onClick={() => setSortBy("topRated")}
              size="sm"
            >
              Лучшие
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedModels.map((model) => (
            <div
              key={model.id}
              className="bg-card border rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => setSelectedModel(model.id)}
            >
              <div className="aspect-square bg-muted relative">
                <img
                  src={model.imageUrl || "/placeholder.svg"}
                  alt={model.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-1">{model.name}</h3>
                <p className="text-sm text-muted-foreground mb-2">от {model.author}</p>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>⭐ {model.rating}/5</span>
                  <span>↓ {model.downloads}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
