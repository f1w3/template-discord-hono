import * as handlers from "@/handlers/_";
import { factory } from "@/init";

export default factory.discord().loader(Object.values(handlers));
