import Page, { generateMetadata, generateStaticParams } from './_components'

// Тонкий вход маршрута.
//
// 🔒 ОКНО СВЕЖЕСТИ ОБЪЯВЛЯЕТСЯ ЗДЕСЬ. Next разбирает значение сегмента
// статически и отвергает реэкспорт (`export { revalidate } from './_components'`
// — ошибка сборки); функции реэкспортировать можно. Минута — потому что счётчик
// голосов живёт сутки, а после каждого голоса маршрут сбрасывает страницу сам.
export const revalidate = 60

export { generateMetadata, generateStaticParams }
export default Page
