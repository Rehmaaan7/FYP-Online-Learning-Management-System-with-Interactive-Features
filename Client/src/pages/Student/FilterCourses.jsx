// import { Checkbox } from "@/components/ui/checkbox";
// import { Label } from "@/components/ui/label";
// import {
//   Select,
//   SelectContent,
//   SelectGroup,
//   SelectItem,
//   SelectLabel,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Separator } from "@/components/ui/separator";
// import React, { useState } from "react";

// const categories = [
//   {
//     id: "networking",
//     label: "networking",
//   },
//   {
//     id: "development",
//     label: "development",
//   },
//   {
//     id: "data science",
//     label: "data science",
//   },
//   {
//     id: "hacking",
//     label: "hacking",
//   },
//   {
//     id: "artificial intelligence",
//     label: "artificial intelligence",
//   },
//   {
//     id:"cloud computing",
//     label:"cloud computing",
//   }
// ];
// const FilterCourses = ({ FilterCoursesHandler }) => {
//   const [selectedCategories, setSelectedCategories] = useState([]);
//   const [sort, setSort] = useState("");

//   const selectedCategoriesHandler = (categoryId) => {
//     setSelectedCategories((prev) => {
//       const newCategories = prev.includes(categoryId)
//         ? prev.filter((id) => id !== categoryId)
//         : [...prev, categoryId];
//       FilterCoursesHandler(newCategories, sort);
//       return newCategories;
//     });
//   };
//   const sortByPriceHandler = (selectedSort) => {
//     setSort(selectedSort);
//     FilterCoursesHandler(selectedCategories, selectedSort);
//   };

//   return (
//     <div className="w-full lg:w-[280px] shrink-0 border rounded-lg p-4 bg-background">
//       <div className="flex flex-col sm:flex-row lg:flex-col gap-4 lg:gap-6">
//         <div className="flex items-center justify-between gap-4">
//           <h1 className="font-semibold text-lg">Filter Options</h1>

//           <Select onValueChange={sortByPriceHandler}>
//             <SelectTrigger className="w-[140px]">
//               <SelectValue placeholder="Sort by" />
//             </SelectTrigger>

//             <SelectContent>
//               <SelectGroup>
//                 <SelectLabel>Sort by Price</SelectLabel>
//                 <SelectItem value="low">Low to High</SelectItem>
//                 <SelectItem value="high">High to Low</SelectItem>
//               </SelectGroup>
//             </SelectContent>
//           </Select>
//         </div>

//         <Separator />

//         <div>
//           <h1 className="font-medium mb-3">Category</h1>

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
//             {categories.map((category, index) => (
//               <div className="flex items-center space-x-2" key={index}>
//                 <Checkbox
//                   className="border-2 border-gray-400 data-[state=checked]:border-primary"
//                   id={category.id}
//                   onCheckedChange={() => selectedCategoriesHandler(category.id)}
//                 />

//                 <Label className="text-sm font-medium leading-none cursor-pointer">
//                   {category.label}
//                 </Label>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
//   // return (
//   //   <div className='w-full md:w-[20%]'>
//   //     <div className='flex items-center justify-between'>
//   //       <h1 className='font-semibold text-lg md:text-1xl'>
//   //         filter options
//   //       </h1>
//   //       <Select onValueChange={sortByPriceHandler}>
//   //         <SelectTrigger>
//   //           <SelectValue placeholder={"sort by"}></SelectValue>

//   //         </SelectTrigger>
//   //         <SelectContent>
//   //          <SelectGroup>
//   //           <SelectLabel> sort by price</SelectLabel>
//   //            <SelectItem value="low">low to high</SelectItem>
//   //           <SelectItem value="high"> high to low</SelectItem>
//   //          </SelectGroup>
//   //         </SelectContent>
//   //       </Select>
//   //       </div>
//   //       <Separator className="my-4" />
//   //       <div>
//   //         <h1>Cateory</h1>
//   //         {
//   //           categories.map((category,index)=>
//   //             <div className='flex items-center space-x-2 my-2' key={index}>
//   //               <Checkbox id={category.id} onCheckedChange={()=>selectedCategoriesHandler(category.id)} />
//   //                 <Label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
//   //                   {category.label}
//   //                 </Label>
//   //             </div>

//   //           )
//   //         }

//   //       </div>

//   //   </div>
//   // )
// };

// export default FilterCourses;

























import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { SlidersHorizontal } from "lucide-react";
import React, { useState } from "react";

const CATEGORIES = [
  { id: "networking", label: "networking" },
  { id: "development", label: "development" },
  { id: "data science", label: "data science" },
  { id: "hacking", label: "hacking" },
  { id: "artificial intelligence", label: "artificial intelligence" },
  { id: "cloud computing", label: "cloud computing" },
];

const FilterCourses = ({ FilterCoursesHandler }) => {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [sort, setSort] = useState("");

  const selectedCategoriesHandler = (categoryId) => {
    setSelectedCategories((prev) => {
      const newCategories = prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId];
      FilterCoursesHandler(newCategories, sort);
      return newCategories;
    });
  };

  const sortByPriceHandler = (selectedSort) => {
    setSort(selectedSort);
    FilterCoursesHandler(selectedCategories, selectedSort);
  };

  const clearFiltersHandler = () => {
    setSelectedCategories([]);
    setSort("");
    FilterCoursesHandler([], "");
  };

  const hasActiveFilters = selectedCategories.length > 0 || Boolean(sort);

  return (
    <aside className="w-full shrink-0 rounded-2xl border border-yellow-200/70 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 lg:w-[280px] lg:p-5">
      <div className="flex flex-col gap-4 lg:gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-green-700 dark:text-green-400" />
            <h2 className="text-base font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-lg">
              Filter Options
            </h2>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFiltersHandler}
              className="text-xs font-semibold text-green-700 underline-offset-2 hover:underline dark:text-green-400"
            >
              Reset
            </button>
          )}
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-stretch">
          <Label
            htmlFor="sort-by-price"
            className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
          >
            Sort by Price
          </Label>

          <Select value={sort} onValueChange={sortByPriceHandler}>
            <SelectTrigger
              id="sort-by-price"
              className="w-full border-zinc-300 bg-white text-zinc-900 focus:ring-green-600/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
            >
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>

            <SelectContent className="border-yellow-200 bg-white text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100">
              <SelectGroup>
                <SelectLabel className="text-zinc-500 dark:text-zinc-400">
                  Sort by Price
                </SelectLabel>
                <SelectItem
                  value="low"
                  className="focus:bg-green-50 focus:text-green-900 dark:focus:bg-zinc-800 dark:focus:text-green-300"
                >
                  Low to High
                </SelectItem>
                <SelectItem
                  value="high"
                  className="focus:bg-green-50 focus:text-green-900 dark:focus:bg-zinc-800 dark:focus:text-green-300"
                >
                  High to Low
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <Separator className="bg-yellow-200/70 dark:bg-zinc-800" />

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Category
          </h3>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
            {CATEGORIES.map((category) => {
              const isChecked = selectedCategories.includes(category.id);

              return (
                <div
                  key={category.id}
                  className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 transition-colors ${
                    isChecked
                      ? "border-green-600/60 bg-green-50/80 dark:border-green-500/60 dark:bg-green-950/50"
                      : "border-transparent hover:bg-green-50/40 dark:hover:bg-zinc-800/60"
                  }`}
                >
                  <Checkbox
                    id={category.id}
                    checked={isChecked}
                    onCheckedChange={() =>
                      selectedCategoriesHandler(category.id)
                    }
                    className="border-zinc-400 data-[state=checked]:border-green-600 data-[state=checked]:bg-green-600 dark:border-zinc-600 dark:data-[state=checked]:border-green-500 dark:data-[state=checked]:bg-green-600"
                  />

                  <Label
                    htmlFor={category.id}
                    className="min-w-0 flex-1 cursor-pointer text-sm font-medium text-zinc-700 leading-none dark:text-zinc-300"
                  >
                    {category.label}
                  </Label>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </aside>
  );
};

export default FilterCourses;