type Props = {
  category: string;
  categoryImage: string;
};

export default function ProductCard({ category, categoryImage }: Props) {
  return (
    <div className="min-w-full">
      <div className="w-full h-full aspect-square bg-gradient-to-br from-[#E8F5E8] to-[#D4EDD4] rounded-2xl p-8 flex items-center justify-center shadow-sm hover:shadow-md transition-shadow duration-300">
        <img
          src={categoryImage}
          alt={category}
          className="w-full h-full object-contain max-w-[200px] max-h-[200px]"
        />
      </div>
    </div>
  );
}
