
import ProductCard from "./productCard";

export default function OnSaleNow() {
    return (
        <div>
            <h1>On sale now</h1>

            <ProductCard
                name="macbook"
                image="https://picsum.photos/id/1/200/300"
                price="$555"
            />

            <ProductCard
                name="iphone"
                image="https://picsum.photos/id/2/200/300"
                price="$998"
            />
        </div>
    );
}
