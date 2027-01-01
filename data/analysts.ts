export type AnalystClass = {
  title: string;
  /** Group photo in /public/images. The About page hides the section until
   *  this is set. */
  image?: string;
  /** Listed under the photo. Optional. */
  names: string[];
};

export const analystClass: AnalystClass = {
  title: "Spring 2027 Analyst Class",
  names: [],
};
