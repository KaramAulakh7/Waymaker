import { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Button } from "../ui/button";


interface PaginationProps {
  totalItems: number;
  initialPage?: number;
  initialPageSize?: number;
  pageSizeOptions?: number[];
  onPageChange: (page: number, pageSize: number) => void;
  className?: string;
  isSelect?: boolean;
}
const Pagination = ({
  totalItems,
  initialPage = 1,
  initialPageSize = 10,
  pageSizeOptions = [5, 10, 25, 50, 100],
  onPageChange,
  isSelect = true,
  className = "",
}: PaginationProps) => {
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [totalPages, setTotalPages] = useState(1);
  useEffect(() => {
    const pages = Math.max(1, Math.ceil(totalItems / pageSize));
    setTotalPages(pages);
    if (currentPage > pages) {
      setCurrentPage(1);
      onPageChange(1, pageSize);
    }
  }, [totalItems, pageSize, currentPage, onPageChange]);
  const handlePageSizeChange = (newSize: string) => {
    const size = parseInt(newSize, 10);
    setPageSize(size);
    setCurrentPage(1);
    onPageChange(1, size);
  };
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    onPageChange(page, pageSize);
  };
  const goToFirstPage = () => {
    if (currentPage !== 1) {
      handlePageChange(1);
    }
  };
  const goToPreviousPage = () => {
    if (currentPage > 1) {
      handlePageChange(currentPage - 1);
    }
  };
  const goToNextPage = () => {
    if (currentPage < totalPages) {
      handlePageChange(currentPage + 1);
    }
  };
  const goToLastPage = () => {
    if (currentPage !== totalPages) {
      handlePageChange(totalPages);
    }
  };
  // Generate array of page numbers to display
  const getPageNumbers = () => {
    const visiblePages = [];
    let startPage, endPage;
    if (totalPages <= 5) {
      // If we have less than 5 pages, show all
      startPage = 1;
      endPage = totalPages;
    } else {
      // Always show current page and 2 before/after when possible
      startPage = Math.max(1, currentPage - 2);
      endPage = Math.min(totalPages, currentPage + 2);
      // Adjust if we're near the beginning or end
      if (currentPage <= 3) {
        startPage = 1;
        endPage = 5;
      } else if (currentPage >= totalPages - 2) {
        startPage = totalPages - 4;
        endPage = totalPages;
      }
    }
    for (let i = startPage; i <= endPage; i++) {
      visiblePages.push(i);
    }
    return visiblePages;
  };
  return (
    <div
      className={`flex flex-col sm:flex-row justify-between items-center gap-4 p-4 bg-card border-t border-border ${className}`}
    >
      <div className="flex items-center gap-2">
        {isSelect && (
          <Select
            value={pageSize.toString()}
            onValueChange={handlePageSizeChange}
          >
            <SelectTrigger className="w-[100px] h-8 border border-input bg-background hover:bg-muted/50 transition-colors">
              <SelectValue placeholder={pageSize} />
            </SelectTrigger>
            <SelectContent>
              {pageSizeOptions.map((size) => (
                <SelectItem key={size} value={size.toString()}>
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </div>
      <div className="flex items-center gap-1">
        <Button
          variant="outline"
          size="icon"
          disabled={currentPage === 1}
          onClick={goToFirstPage}
          className="h-8 w-8 border-input bg-background hover:bg-muted/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronsLeft className="h-4 w-4" />
          <span className="sr-only">First page</span>
        </Button>
        <Button
          variant="outline"
          size="icon"
          disabled={currentPage === 1}
          onClick={goToPreviousPage}
          className="h-8 w-8 border-input bg-background hover:bg-muted/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="h-4 w-4" />
          <span className="sr-only">Previous page</span>
        </Button>
        <div className="flex items-center gap-1 mx-1">
          {getPageNumbers().map((page) => (
            <Button
              key={page}
              variant={currentPage === page ? "default" : "outline"}
              size="icon"
              onClick={() => handlePageChange(page)}
              className={`h-8 w-8 transition-colors ${
                currentPage === page 
                  ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm" 
                  : "border-input bg-background hover:bg-muted/50"
              }`}
            >
              {page}
            </Button>
          ))}
        </div>
        <Button
          variant="outline"
          size="icon"
          disabled={currentPage === totalPages}
          onClick={goToNextPage}
          className="h-8 w-8 border-input bg-background hover:bg-muted/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronRight className="h-4 w-4" />
          <span className="sr-only">Next page</span>
        </Button>
        <Button
          variant="outline"
          size="icon"
          disabled={currentPage === totalPages}
          onClick={goToLastPage}
          className="h-8 w-8 border-input bg-background hover:bg-muted/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronsRight className="h-4 w-4" />
          <span className="sr-only">Last page</span>
        </Button>
      </div>
    </div>
  );
};
export default Pagination;
