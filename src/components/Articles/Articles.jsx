import { useSearchParams } from "react-router-dom"

const dummyArticles = [
    {id:1, title:'Laptop Reviews', views:250, category:'electronic'},
    {id:2, title:'Smartphone Tips', views:300, category:'electronic'},
    {id:3, title:'Running Shoes', views:250, category:'Fashion'},
    {id:4, title:'Washing Machine Guide', views:250, category:'electronic'},
]

const Articles = () => {
   const [searchParams,setSearchParams] = useSearchParams()

   const sortBy = searchParams.get('sortBy')
   const category = searchParams.get('category')
   const sortByViews = searchParams.get('sortByViews')
   let filteredArticles = dummyArticles

   const handleClick=()=>{
    setSearchParams({
        sortByViews:'true',
        category:'electronic'
    })
   }

   if(category){
    filteredArticles = filteredArticles.filter((article)=>(
        article.category === category
    ))
   }

   if(sortByViews==='true'){
    filteredArticles = [...filteredArticles].sort((a,b)=>a.views-b.views)
   }

  return (
    <div>
      <h1>Articles page</h1>
      <p>SortBy:{sortBy ?? sortByViews}  Category:{category}</p>
      <button onClick={handleClick}>Click</button>
      <ul>
      {
        filteredArticles.map((article)=>(
            <li key={article.id}>{article.title} - {article.views} - {(article.category)}</li>
        ))
      }
      </ul>
    </div>
  )
}

export default Articles
