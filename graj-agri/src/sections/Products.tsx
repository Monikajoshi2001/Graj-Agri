import ProductCard from "../components/ProductCard";
import fertilizers_img from "../assets/products/cover_images/fertilizers.png";
import insecticides_img from "../assets/products/cover_images/insecticides.png";
import fungicides_img from "../assets/products/cover_images/fungicides.png";
import herbicides_img from "../assets/products/cover_images/herbicides.png";
import Carousel from "../components/Carousel";

type ProductType = {
  category: string;
  categoryImage: string;
}

export default function Products() {
  const products: ProductType[]  = [
    { category: "fertilizers", categoryImage: fertilizers_img},
    { category: "insecticides", categoryImage: insecticides_img},
    { category: "fungicides", categoryImage: fungicides_img},
    { category: "herbicides", categoryImage: herbicides_img},
  ];

  return (
    <section id="products" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center mb-16">
          <h2 className="font-averia-gruesa text-5xl text-center text-heading mb-6">
            Our Products
          </h2>
          <p className="text-center max-w-4xl text-gray-600 text-base sm:text-lg leading-relaxed">
            From herbicides to fertilizers, insecticides, and fungicides, we
            deliver trusted products to help farmers grow better every season.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 place-items-center max-w-4xl mx-auto">
          {products.map((product) => (
            <Carousel key={product.category} productCategory={product.category}> 
              <ProductCard category={product.category} categoryImage={product.categoryImage} />
            </Carousel>

          ))}
        </div>
      </div>
    </section>
  );
}
