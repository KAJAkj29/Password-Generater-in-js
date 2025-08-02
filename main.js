document.getElementById("btn").addEventListener("click",()=>{
    let r = document.getElementById("range").value

    let Ucase = document.getElementById("Ucase")
    let Lcase = document.getElementById("Lcase")
    let num = document.getElementById("num")
    let Scase = document.getElementById("Scase")

    let ch =""

    if(Ucase.checked || Lcase.checked  || num.checked  || Scase.checked){
        if(Ucase.checked)
        {
            ch+="ABCDEFGHIJKLMNOPQRSTUVWXYZ"
        }

        if(Lcase.checked)
        {
            ch+="abcdefghijklmnopqrstuvwxyz"
        }

        if(num.checked)
        {
            ch+="0123456789"
        }

        if(Scase.checked)
        {
            ch+="!@#$%^&*()[]-_=+\\';:/?.,><"
        }

        let s1=""
        for(let i=0;i<r;i++)
        {
            let r = Math.floor(Math.random()*ch.length)
            s1+=ch[r]
        }
        console.log(s1);
        
        document.getElementById("show").value = s1
    }
    else
    {
        alert("Please Check !");
    }
    
    
})

document.getElementById("copy").addEventListener("click",()=>{
    let text = document.getElementById("show").value
    navigator.clipboard.writeText(text)
    alert("Copy !"+text)
})