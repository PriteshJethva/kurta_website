import React from 'react'
import BestSeller from "./BestSeller";
import { Link } from 'react-router';
import { ROUTES } from "../routes";
const TopPicks = () => {
    const topPickProducts = [
        {
            image: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_5096feed-4a27-4218-8f3d-e9fd2e048dc7.webp?v=1772630917&width=533",
            hoverImage: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_52531e91-f0fc-4513-b0d1-52040546f13c.webp?v=1772630917&width=720",
            title: "Elvish Yadav Adition Black Kurta Pajama With Dupatta",
            rating: "4.9",
            reviews: "90",
            oldPrice: "7,999.00",
            newPrice: "4,499.00",
            href: "https://jashnkurta.com/products/elvish-yadav-adition-black-kurta-pajama-with-dupatta",
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_ed0f15f3-ce6c-4a51-b977-56be1d7d97d2.jpg?v=1772630966&width=533",
            hoverImage: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_ac169a4f-433f-4538-9782-37f5d696e5d7.jpg?v=1772630966&width=533",
            title: "Vinay Rana Black kurta set With Embroidery work",
            rating: "4.9",
            reviews: "76",
            oldPrice: "4,999.00",
            newPrice: "2,899.00",
            href: "https://jashnkurta.com/products/hot-red-kurta-pajama-with-embroidery",
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_ec1bfb81-d3ef-40ad-a194-3f52a6b34563.png?v=1772634656&width=533",
            hoverImage: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_4784afc3-0164-4351-a185-b511d1b4572a.png?v=1772634656&width=533",
            title: "Armani Black Kurta Set Ranveer Singh Adition",
            rating: "4.9",
            reviews: "53",
            oldPrice: "4,999.00",
            newPrice: "2,699.00",
            href: "https://jashnkurta.com/products/olive-green-new-collection-emrordary-with-pajama",
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_ea8d2af5-6627-4558-97af-15089852d960.jpg?v=1768830336&width=533",
            hoverImage: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_5a108006-bfaa-4abd-9146-df837994f8f8.jpg?v=1768830336&width=533",
            title: "Z BLACK kurta pajama set with Embroidery",
            rating: "4.9",
            reviews: "69",
            oldPrice: "4,499.00",
            newPrice: "2,799.00",
            href: "https://jashnkurta.com/products/hot-red-kurta-pajama-with-embroidery",
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/preview_images/b9744d507e0e4732bc15ece5bef71cf6.thumbnail.0000000000.jpg?v=1768810932&width=720",
            hoverImage: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_a670265e-510e-4e6c-bd46-e3bd7fb049b1.jpg?v=1764929049&width=720",
            title: "Ranveer Singh Cream Ivory kurta pajama with Embroidery",
            rating: "5.0",
            reviews: "64",
            oldPrice: "4,999.00",
            newPrice: "3,299.00",
            href: "https://jashnkurta.com/products/off-white-kurta-set-with-embroidery-work",
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_5f86d511-3e52-4caa-8a37-b5d2dabcca3b.jpg?v=1771677376&width=533",
            hoverImage: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_4e454f4d-9e22-4e9e-8d0a-7c5e5ace52c2.jpg?v=1771671749&width=533",
            title: "Yellow Ethnic Embroidered Kurta",
            rating: "5.0",
            reviews: "43",
            oldPrice: "4,999.00",
            newPrice: "3,299.00",
            href: "https://jashnkurta.com/products/hot-red-kurta-pajama-with-embroidery",
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/544070456-17951589669009297_583068890542017892_n_webp.jpg?v=1758308551&width=533",
            hoverImage: "https://jashnkurta.com/cdn/shop/files/541963383-17951589642009297_82854912024355035_n_webp.jpg?v=1758308551&width=533",
            title: "White Hand Embroidery Cotton Kurta Pajama",
            rating: "4.9",
            reviews: "88",
            oldPrice: "3,999.00",
            newPrice: "1,999.00",
            href: "https://jashnkurta.com/products/hot-red-kurta-pajama-with-embroidery",
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/602925061-18083344733276751_8936950710824230106_n_0d48bd03-714f-4238-bb6c-a81f92b2f024.jpg?v=1769687138&width=533",
            hoverImage: "https://jashnkurta.com/cdn/shop/files/603919106-18083344721276751_8808631138090395781_n.jpg?v=1769687138&width=720",
            title: "Kapil Sharma Adition Kurta Set With Embroidery",
            rating: "4.9",
            reviews: "84",
            oldPrice: "7,999.00",
            newPrice: "3,999.00",
            href: "https://jashnkurta.com/products/kapil-sharma-adition-kurta-set-with-embroidery",
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_26e47f4a-237d-4741-94cb-ca17ede068d7.jpg?v=1772102475&width=533",
            hoverImage: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_1b30f1a2-1e1e-4b74-bb1e-09c2c247aa35.jpg?v=1772102475&width=533",
            title: "Black Kurta Cream Pajama With Dupatta Embroidery work",
            rating: "4.9",
            reviews: "51",
            oldPrice: "5,299.00",
            newPrice: "3,299.00",
            href: "https://jashnkurta.com/products/hot-red-kurta-pajama-with-embroidery",
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_46081380-ee05-4581-a29a-5ed6a774e13b.jpg?v=1768903950&width=533",
            hoverImage: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_f84d003f-5828-4750-9cd7-43973ad0e1fe.jpg?v=1768835984&width=533",
            title: "Neavy Blue  Kurta set  With dupata Embroidery work",
            rating: "4.9",
            reviews: "83",
            oldPrice: "4,999.00",
            newPrice: "2,899.00",
            href: "https://jashnkurta.com/products/hot-red-kurta-pajama-with-embroidery",
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_e27a61a7-3169-42f8-ae2e-2e64e332efd8.jpg?v=1768830411&width=533",
            hoverImage: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_87b8fb8c-514b-4506-9444-e561b3f4cd8d.jpg?v=1768830871&width=533",
            title: "Arjun Addition Neavy Blue  Kurta  Dupata Set With Heavy Emroidary",
            rating: "4.9",
            reviews: "92",
            oldPrice: "4,999.00",
            newPrice: "3,299.00",
            href: "https://jashnkurta.com/products/hot-red-kurta-pajama-with-embroidery",
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/preview_images/7f6cc8d48cad4b49bced42fbc859b802.thumbnail.0000000000.jpg?v=1763041340&width=720",
            hoverImage: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_8e59f4a5-d88d-4296-b11c-5c4b82700845.jpg?v=1766683495&width=720",
            title: "BLACK VELVAT KURTA PAJAMA Ivory Dori With Embroidery",
            rating: "4.9",
            reviews: "73",
            oldPrice: "7,599.00",
            newPrice: "3,799.00",
            href: "https://jashnkurta.com/products/black-with-lvory-dori-embroidery-kurta-set",
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/545345088-832635775934657_2510885989841283755_n.jpg?v=1759131351&width=533",
            hoverImage: "https://jashnkurta.com/cdn/shop/files/545018505-832635659268002_2928911492090754047_n.jpg?v=1759130811&width=720",
            title: "Ivory Embroidered Kurta Pajama Set For Men",
            rating: "5.0",
            reviews: "40",
            oldPrice: "7,999.00",
            newPrice: "2,999.00",
            href: "https://jashnkurta.com/products/ethnic-ivory-off-white-kurta-pajama-with-embroidery",
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_333277e5-15ae-4ebe-bcb0-bd8233b80cb4.jpg?v=1771843974&width=533",
            hoverImage: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_2fb9b8df-b512-46c9-acde-94f032a41b01.png?v=1771843974&width=533",
            title: "Ivory silk kurta set with Embroidery",
            rating: "4.9",
            reviews: "101",
            oldPrice: "4,499.00",
            newPrice: "2,999.00",
            href: "https://jashnkurta.com/products/hot-red-kurta-pajama-with-embroidery",
        },
        {
            image: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_855af5c4-0422-4d83-b769-44724d621e24.jpg?v=1765112684&width=533",
            hoverImage: "https://jashnkurta.com/cdn/shop/files/rn-image_picker_lib_temp_fbd78846-06b3-4374-88b6-514eb67b4bfb.jpg?v=1765112684&width=720",
            title: "Black Ayushaman Adition Kurta Set With Dupatta Embroidery Work",
            rating: "4.9",
            reviews: "65",
            oldPrice: "4,999.00",
            newPrice: "3,199.00",
            href: "https://jashnkurta.com/products/black-embroidery-kurta-pajama-with-dupatta",
        },
    ];
    return (
        <>
            <section className="top-picks-section">
                <div className="container">
                    <div className="top-pick-title">
                        <span className="title-1">TOP PICKS</span>
                        <span className="title-2">Our Most Viewed Styles</span>
                    </div>
                    <div className="top-picks-grid">
                        {topPickProducts.map((product) => (
                            <BestSeller
                                key={product.href}
                                href={product.href}
                                image={product.image}
                                hoverImage={product.hoverImage}
                                title={product.title}
                                rating={product.rating}
                                reviews={product.reviews}
                                oldPrice={product.oldPrice}
                                newPrice={product.newPrice}
                            />
                        ))}
                    </div>
                    <div className="viewall-button">
                        <Link to={ROUTES.collections.newArrival}>Explore More</Link>
                    </div>
                </div>
            </section>
        </>
    )
}

export default TopPicks;
