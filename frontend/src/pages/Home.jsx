import React from 'react'
import BannerSlider from '../components/BannerSlider'
// import AllCategory from '../components/AllCategory'
import Category from './Category'

const Home = () => {
    return (
        <>
            <BannerSlider />
            {/* <AllCategory /> */}
            {/* yha all category show hogi and click krne par particular category ka product show hoga  */}
            <Category title="Shop By Category" />
        </>
    )
}

export default Home
