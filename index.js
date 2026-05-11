document.addEventListener("keydown", function(event) {
    console.log(event); // هنا سنرى "الكائن" الذي يحتوي على كل تفاصيل الضغطة
});
a={
    name:'amro',
    id:12,
    f:function(){
alert('w')
    }
}
function A(name,id){
    let name1=name;
    this.id=id

}
let g=new A('amro',15);
alert(g.name1)
