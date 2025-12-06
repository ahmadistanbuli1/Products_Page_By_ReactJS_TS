import type { IProduct } from "../interfaces";
import { txtSlicer } from "../utils/functions";
import Image from "./Image";
import Button from "./ui/Button";

interface IProps {
  product: IProduct;
}

const ProductCard = ({ product }: IProps) => {
  return (
    <div className="max-w-sm md:max-w-lg border mx-auto border-gray-300 rounded-md p-2 flex flex-col">
      <Image
        className={"rounded-md w-lg object-contain"}
        alt={"Product Name"}
        imageURL={product.imageURL}
      ></Image>
      <h3 className="my-4">{product.title}</h3>
      <p>{txtSlicer(product.description, 50)}</p>
      <div className="flex items-center gap-1 my-1">
        <span className="w-5 h-5 bg-indigo-500 rounded-full cursor-pointer"></span>
        <span className="w-5 h-5 bg-fuchsia-800  rounded-full cursor-pointer"></span>
        <span className="w-5 h-5 bg-amber-700 rounded-full cursor-pointer"></span>
      </div>

      <div className="flex items-center justify-between my-4">
        <span>$500.0</span>
        <Image
          className={"rounded-full w-10 h-10 object-contain"}
          alt={"Product Name"}
          imageURL={product.category.imageURL}
        ></Image>
      </div>

      <div className="flex items-center justify-between gap-3">
        <Button width={"w-full"} className="bg-green-500 hover:bg-green-700">
          {"Edit"}
        </Button>
        <Button className="bg-fuchsia-500 hover:bg-fuchsia-800">
          {"Delete"}
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;
