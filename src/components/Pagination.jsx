import React from 'react'

function Pagination({ totalProducts, productPerPage, setCurrentPage, currentPage }) {

    let pages = []
    for (let i = 1; i <= totalProducts / productPerPage; i++) {
        pages.push(i)

    }
    console.log(pages);

    return (
        <>
            <button onClick={()=>setCurrentPage(currentPage-1)} className='btn' disabled={currentPage==1}><i className="fa-solid fa-backward"></i></button>

            {

                pages?.map(page => (
                    <button className={`btn  ms-2  ${currentPage == page? 'bg-success text-light':''} `} onClick={() => setCurrentPage(page)}>{page}</button>

                ))
            }
            <button className='btn ms-2' onClick={()=>setCurrentPage(currentPage+1)} disabled={currentPage==pages.length}><i className="fa-solid fa-forward"></i></button>


        </>
    )
}

export default Pagination