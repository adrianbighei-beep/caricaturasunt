export type Img = { p: string; w: number; h: number; alt: string }
export type Work = { slug: string; title: string; meta: string; desc: string; paras: string[]; images: Img[]; video?: string; date: string; cats: string[] }
export type Cat = { slug: string; title: string; name: string; lead: string; paras: string[]; works: string[] }
export type Review = { name: string; time: number; stars: number; text: string }
export type Quote = { text: string[]; by: string }
export type Data = { works: Work[]; cats: Cat[]; reviews: Review[]; quotes: Quote[] }
