import mongoosePaginate from "mongoose-paginate-v2";

const paginate = async (model, query = {}, reqQuery = {}, options = {}) => {
  const { page = 1, limit = 2, sort = "createdAt" } = reqQuery;
  const paginationOption = {
    page: parseInt(page),
    limit: parseInt(limit),
    sort,
    ...options,
  };
  try {
    const result = await model.paginate(query, paginationOption);
    return {
      data: result.docs,
      totalDocs: result.totalDocs,
      limit: result.limit,
      totalPages: result.totalPages,
      CurrentPage: result.page,
      Counter: result.pagingCounter,
      hasPrevPage: result.hasPrevPage,
      hasNextPage: result.hasNextPage,
      prevPage: result.prevPage,
      nextPage: result.nextPage,
    };
  } catch (error) {
    console.log("Pagination Error", error.message);
  }
};

export default paginate;
