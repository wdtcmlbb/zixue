const query = (interval = 1000) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve('123')
        }, interval)
    })
}
const  API={
    query
}
export default API