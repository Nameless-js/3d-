export interface Model {
  id: number
  name: string
  author: string
  description: string
  imageUrl: string
  modelUrl: string
  rating: number
  downloads: number
  date: string
}

export const modelsData: Model[] = [
  {
    id: 1,
    name: "Футбольный мяч",
    author: "Иван Петров",
    description:
      "Реалистичная 3D модель футбольного мяча с детализированной текстурой. Идеально подходит для спортивных проектов, игр и визуализаций. Модель оптимизирована для рендеринга и имеет правильную топологию.",
    imageUrl: "/realistic-soccer-ball.jpg",
    modelUrl: "/3d-soccer-ball-model.jpg",
    rating: 4.8,
    downloads: 1250,
    date: "2025-01-15",
  },
  {
    id: 2,
    name: "Футбольная бутса",
    author: "Мария Сидорова",
    description:
      "Профессиональная футбольная бутса с шипами. Высокодетализированная модель включает все элементы: шнурки, текстуру кожи, подошву с шипами. Отлично подходит для спортивных каталогов и игровых проектов.",
    imageUrl: "/professional-soccer-cleat-boot.jpg",
    modelUrl: "/3d-soccer-boot-model.jpg",
    rating: 4.9,
    downloads: 980,
    date: "2025-01-20",
  },
  {
    id: 3,
    name: "Кубок чемпиона",
    author: "Алексей Смирнов",
    description:
      "Элегантный кубок победителя футбольного турнира. Модель выполнена с высокой степенью детализации, включает гравировки и металлический блеск. Идеальна для наградных церемоний и спортивных презентаций.",
    imageUrl: "/golden-trophy-cup-champion.jpg",
    modelUrl: "/3d-trophy-cup-model.jpg",
    rating: 5.0,
    downloads: 1500,
    date: "2025-01-25",
  },
]
