//  const titles = document.getElementsByTagName('h3')
// for(const title of titles){
//     console.log(title.innerText);
    
// }


// const details = document.getElementsByTagName('p')
// for(const detail of details){
//    detail.innerText = "we can change p by using js dom"
    
// }

const secondTitle = document.getElementById("second")
secondTitle.style.backgroundColor = 'blue'
secondTitle.style.padding = '20px 300px'
secondTitle.style. fontSize = '20px'


    


// document.querySelectorAll(".blog")

// const li = document.createElement('li');
// li.innerText = "li is created by us"
// const div = document.getElementById("ul")
// div.appendChild(li)
 
const article = document.createElement('article');
article.classList.add('blog')

const h3 = document.createElement('h3')
h3.innerText = " This is heading five 5";
const p = document.createElement('p')
p.innerText = "ero quas sequi corrupti debitis voluptatum dolorem similique recusandae suscipit quia doloribus reiciendis"

article.appendChild(h3);
article.appendChild(p);
console.log(article);

const body =  document.getElementById('body');
body.appendChild(article);


const blogs = document.getElementsByClassName('blog');
for(const blog of blogs){
   blog.style.border = '2px solid gray'
   blog.style.margin = '20px'
   blog.style.padding = '20px'
}



// Fast //


// console.log(document.body);

// const student = {
//     name:"biddut hasan",
//     age:"20",
//     isMarid:false
// }

// student.age = 55;
// console.log(student);




