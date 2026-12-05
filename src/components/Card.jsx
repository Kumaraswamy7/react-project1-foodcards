import React from 'react'

const Card = (props) => {
  return (
    <div>
        <div className="card">
            <div className='main'>
                <div className="item-img">
                    <img src={props.img} alt="" />
                </div>
                <div className="item-content">
                    <div className="content">
                        <h3 id='name'>{props.name}</h3>
                        <p id='description'>{props.description}</p>
                    </div>
                    <h2 id='price'>{props.price}</h2>
                </div>
            </div>
            <div className="item-status">
                <p className='status'>{props.status}:{props.stocksize}</p>
                <div className='cart'><i class="fa-solid fa-basket-shopping" id='cart-icon'></i></div>
            </div>
        </div>
    </div>
  )
}

export default Card