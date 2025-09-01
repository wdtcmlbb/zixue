
const CHUNK_SIZE = 1024 * 1024 * 5;//5M

const THREAD_COUNT = navigator.hardwareConcurrency || 4 //获取cpu核数

export async function cutFile(file: any) {

    return new Promise((resolve) => {
        const chunkCount = Math.ceil(file.size / CHUNK_SIZE);//计算文件被切成多少块
        const threadCount = Math.ceil(chunkCount / THREAD_COUNT)//计算每个线程需要切多少块
        const result: any[] = []
        let finishCount = 0
        for (let i = 0; i < THREAD_COUNT; i++) {
            let start = i * threadCount
            const worker = new Worker(new URL('./worker.js', import.meta.url),{
                type:'module'
                
            })
            let end = (i + 1) * threadCount
            if (end > chunkCount) {
                end = chunkCount
            }
            worker.postMessage({
                file,
                CHUNK_SIZE,
                startChunkIndex: start,
                endChunkIndex: end,

            });
            worker.onmessage = (e) => {
                for (let i = start; i < end; i++) {
                    result[i] = e.data[i - start]
                }
                worker.terminate()
                finishCount++
                if (finishCount === THREAD_COUNT) {
                    resolve(result)
                }
            }
        }

    })



}