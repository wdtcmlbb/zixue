import { defineStore } from "pinia";

export const userTalkStore =  defineStore('talk',{
    state(){
        return{
            talklist:[
                {
                    id:'sdafds',
                    msg:'你好'
                  },
                  {
                    id:'sdafds',
                    msg:'你好'        
                  }
            ]
        }
    }
})
