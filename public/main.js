function deletepost(id){
   const ans = confirm("Are you sure to delete this job post")
   if(ans){
    fetch("/job/delete/"+id,{
        method:"post"
    })
    .then((res)=>{
         if(res.ok){
            location.reload()
         }
       });
   }
}
