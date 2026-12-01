export const book = {
  title: "NightShade Academy ",
  author: "Mel Torrefranca",
  year: 2023,

  getBookLabel(){
    return `Borrowed Book: ${this.title} by ${this.author} (${this.year})`;
  }
};

