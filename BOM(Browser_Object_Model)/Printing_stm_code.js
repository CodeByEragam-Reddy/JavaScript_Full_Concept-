let win ={
     doc : {
        wrtln : function(...txt){
            console.log(...txt);
        },
        
        getId : function(elemId=''){
            console.log(`Id = ${elemId}`);
        }
     },
     con : {
        lg : function(...data){
            console.log(...data);
        },

        wrn : function(...data){
            console.warn(...data);
        }
     }
} //destructuring
win.doc.wrtln("hello")
 let{ doc ,con} = win
 doc.wrtln("bye")
 con.lg("12")
 con.wrn("wrong stmt")
 
