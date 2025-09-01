<template>
    <div>
        <div class="drag" ref="drag"> 将文件目录或多个 文件拖动 到此 </div>


        <div>
            <input type="file" title="选择文件" :onchange='ddd' ref="wenjian" multiple>

            <input type="file" ref="wenjianjia" :onchange='ddd' title="选择文件" webkitdirectory mozdirectory odirectoy>

        </div>

        <ul>
            <li v-for="item in list">{{ item.name }} id: {{ item.id }}</li>
        </ul>
        <div>文件数量 {{ list.length }}</div>
        <div>成功 数量 {{ }}</div>
        <div>总大小 {{ }} </div>
        <button @click="console.log(wenjianjia.value)">上传</button>

    </div>
</template>
<script setup lang="ts">
import { ref, onMounted, watchEffect, watch, toRef, onUpdated } from 'vue'

const wenjianjia = ref(null)
const drag = ref(null)
const wenjian = ref(null)
const list = ref([])

const ddd = (aa) => {
    for (let i = 0; i < aa.target.files.length; i++) {
        const obj = {
            name: aa.target.files[i].name,
            size: aa.target.files[i].size,
            type: aa.target.files[i].type,
            id: list.value.length
        }
        list.value.push(obj)
    }
}
onMounted(() => {
    drag.value.ondragenter = (aa) => {
        aa.preventDefault()
    }
    drag.value.ondragover = (aa) => {
        aa.preventDefault()
    }
    drag.value.ondrop = (aa) => {
        aa.preventDefault()
        const items = aa.dataTransfer.items
        console.log(items)
        for (const item of items) {
            const entry = item.webkitGetAsEntry()
            console.log(entry)
            if (entry.isFile) {
                entry.file((file) => {
                    console.log(file)
                    const obj = {
                        name: file.name,
                        size: file.size,
                        type: file.type,
                        id: list.value.length
                    }
                    list.value.push(obj)

                })
            }
            else {
                cccc(entry)


            }

        }


    }
})

function cccc(items){
 const reader = items.createReader()
  reader.readEntries((a) => {
                    for (const item of a) {
                        if (item.isFile) {
                            item.file((file) => {
                                console.log(file)
                                const obj = {
                                    name: file.name,
                                    size: file.size,
                                    type: file.type,
                                    id: list.value.length
                                }
                                list.value.push(obj)

                            })
                        } else {
                            cccc(item)
                        }
                    }
                })

}
















</script>
<style scoped>
.drag {
    width: 100%;
    height: 300px;
    background-color: white;
    color: #000;

    border: 1px solid #000;
}
</style>