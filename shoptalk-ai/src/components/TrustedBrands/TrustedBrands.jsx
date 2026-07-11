import "./TrustedBrands.css";

import brands from "./brands";

import BrandCard from "./BrandCard";

function TrustedBrands(){

return(

<section className="trusted-brands">

<div className="brand-container">

<div className="brand-header">

<span>

🏪 Trusted Shopping Partners

</span>

<h2>

Compare Prices Across India's Top Shopping Platforms

</h2>

<p>

ShopTalk AI compares products from multiple online stores to help you find the lowest price instantly.

</p>

</div>

<div className="brand-grid">

{

brands.map((brand)=>(

<BrandCard

key={brand.id}

logo={brand.logo}

name={brand.name}

/>

))

}

</div>

</div>

</section>

)

}

export default TrustedBrands;