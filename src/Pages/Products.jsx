import { Button, Card, Spin } from "antd"
import { useTodoListStore } from "../store/TodoListStore"
import { useEffect, useMemo } from "react"

export const Products = () => {
    const {getProducts,products,filterCategories,categories, categoryId, setCategory, resetCategory, error, isLoading} = useTodoListStore()
    useEffect(() => {
        getProducts()
        filterCategories()
    },[])

    const filterProducts = useMemo(() => {
        if(categoryId === null) return products
        return products.filter((p) => p.categoryId === categoryId)
    },[products, categoryId])

    return<>
      {error && (
        <Alert type="error" showIcon message={error} style={{ marginBottom: 12 }} />
      )}

    <Button
        type={categoryId === null ? "primary": "default"}
        onClick={resetCategory}
    >Все
    </Button>
        {
            categories.map((item) => (
                <Button type={categoryId === item.id ? "primary": "default"} onClick={() => setCategory(item.id)}>{item.title}</Button>
            ))
        }
    <Spin spinning={isLoading}>
    <div>
        {filterProducts.map((item) => (
            <Card title={item.title}>
                <img style={{width:200, borderRadius:10}} src={item.image}></img>
                <p>{item.description}</p>
                <p>{item.price}</p>
            </Card>
        ))}

       </div>
        
    </Spin>
       
       
    </>
}