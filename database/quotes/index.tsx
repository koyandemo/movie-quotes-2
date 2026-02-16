import { shuffleArray } from "@/lib/utils";
import { DATA_SILENCE_OF_THE_LAMBS } from "./10theSilenceofTheLambs";
import { DATA_SAVING_PRIVATE_RYAN } from "./11savingPrivateRyan";
import { DATA_THE_APARTMENT } from "./12theApartment";
import { DATA_APOCALYPSE_NOW } from "./13apocalypseNow";
import { DATA_SUNSET_BOULEVARD } from "./14sunsetBlvd";
import { DATA_ONE_FLEW_OVER_THE_CUCKOO_NEST } from "./15oneFlewOvertheCuckooNest";
import { DATA_NORTH_BY_NORTHWEST_QUOTES } from "./16northByNorthwest";
import { DATA_REAR_WINDOW } from "./17rearWindow";
import { DATA_VERTIGO } from "./18vertigo";
import { DATA_TAXI_DRIVER } from "./19taxiDriver";
import { DATA_GOD_FATHER } from "./1godFather";
import { DATA_RAGING_BULL } from "./20ragingBull";
import { DATA_DOUBLE_INDEMNITY } from "./21doubleIndemnity";
import { DATA_THE_GREAT_DICTATOR } from "./22theGreatDictator";
import { DATA_THE_BRIDGE_ON_THE_RIVER_KWAI } from "./23theBridgeonTheRiverKwai";
import { DATA_LAWRNCE_OF_ARABIA } from "./24LawrenceOfArabia";
import { DATA_SINGIN_IN_THE_RAIN } from "./25SinginInTheRain";
import { DATA_ALL_ABOUT_EVE } from "./26AllAboutEve";
import { DATA_THE_GRAPES_OF_WRATH } from "./27TheGrapes0fWrath";
import { DATA_ON_THE_WATER_FRONT } from "./28OnTheWaterFront";
import { DATA_TO_KILL_A_MOCKINGBIRD } from "./29ToKillAMockingbird";
import { DATA_CITIZEN_KANE } from "./2citizenKane";
import { DATA_THE_WIZARD_OF_OZ } from "./30TheWizardOfOz";
import { DATA_BEN_HUR } from "./31benHur";
import { DATA_THE_SOUND_OF_MUSIC } from "./32theSoundOfMusic";
import { DATA_THE_TREASURE_OF_THE_SIERRA_MADRE } from "./33theTreasureofTheSierraMadre";
import { DATA_DR_STRANGE_LOVE } from "./34drStrangelove";
import { DATA_AMADEUS } from "./35amadeus";
import { DATA_THE_DEER_HUNTER } from "./36theDeerHunter";
import { DATA_ROCKY } from "./37rocky";
import { DATA_M } from "./38m";
import { DATA_THE_THIRD_MAN } from "./39theThirdMan";
import { DATA_SCHINDLER_LIST } from "./3schindlerList";
import { DATA_CINEMA_PARADISO } from "./40cinemaParadiso";
import { DATA_BICYCLE_THIEVES } from "./41bicycleThieves";
import { DATA_PATHS_OF_GLORY } from "./42pathsOfGlory";
import { DATA_A_CLOCK_WORK_ORANGE } from "./43aClockworkOrange";
import { DATA_ALIEN } from "./44alien";
import { DATA_ALIEN_1986 } from "./45alien-1986";
import { DATA_THE_TERMINATOR } from "./46theTerminator";
import { DATA_THE_TERMINATOR_2 } from "./47theTerminator2";
import { DATA_THE_EXORCIST } from "./48theExorcist";
import { DATA_RAIDERS_OF_THE_LOST_ARK } from "./49raidersOfTheLostArk";
import { DATA_12_ANGRY_MEN } from "./4_12AngryMen";
import { DATA_GLADIATOR } from "./50gladiator-2000";
import { DATA_BRAVE_HEART } from "./51braveheart";
import { DATA_UN_FORGIVEN } from "./52unforgiven";
import { DATA_GRAN_TORINO } from "./53granTorino";
import { DATA_MILLION_DOLLAR_BABY } from "./54millionDollarBaby";
import { DATA_THE_LOIN_KING } from "./55theLionKing";
import { DATA_TOY_STORY } from "./56toyStory";
import { DATA_FINDING_NEMO } from "./57findingNemo";
import { DATA_WALL_E } from "./58wallE";
import { DATA_UP } from "./59up";
import { DATA_2001_SPACE_ODYSSEY } from "./5_2001ASpaceOdyssey";
import { DATA_THE_INCREDIBLES } from "./60theIncredibles";
import { DATA_RATOUILLE } from "./61ratatouille";
import { DATA_COCO } from "./62coco";
import { DATA_INSIDE_OUT } from "./63insideOut";
import { DATA_INTO_THE_SPIDER_VERS } from "./64intoTheSpiderVers";
import { DATA_SHOW_TO_TRAIN_YOUR_DRAGON } from "./65howToTrainYourDragon";
import { DATA_SHREK } from "./66shrek";
import { DATA_MONSTERS } from "./67monsters";
import { DATA_THE_IRON_GIANT } from "./68theIronGiant";
import { DATA_BEAUTY_AND_THE_BEAST } from "./69beautyAndTheBeast";
import { DATA_CASABLANCA } from "./6casablanca";
import { DATA_ALAD_DIN } from "./70aladdin";
import { DATA_SPIRITED_AWAY } from "./71spiritedAway";
import { DATA_PRINCESS_MONONOKE } from "./72princessMononoke";
import { DATA_MY_NEIGHBOR_TOTORO } from "./73myNeighborTotoro";
import { DATA_THE_LORD_OF_THE_RINGS } from "./7theLordOfTheRings";
import { DATA_PSYCHO } from "./8psycho";
import { DATA_CITY_LIGHTS } from "./9cityLights";

export const DATA_QUOTES = [
  ...DATA_GOD_FATHER,
  ...DATA_CITIZEN_KANE,
  ...DATA_SCHINDLER_LIST,
  ...DATA_12_ANGRY_MEN,
  ...DATA_2001_SPACE_ODYSSEY,
  ...DATA_CASABLANCA,
  ...DATA_THE_LORD_OF_THE_RINGS,
  ...DATA_PSYCHO,
  ...DATA_CITY_LIGHTS,
  ...DATA_SILENCE_OF_THE_LAMBS,
  ...DATA_SAVING_PRIVATE_RYAN,
  ...DATA_THE_APARTMENT,
  ...DATA_APOCALYPSE_NOW,
  ...DATA_SUNSET_BOULEVARD,
  ...DATA_ONE_FLEW_OVER_THE_CUCKOO_NEST,
  ...DATA_NORTH_BY_NORTHWEST_QUOTES,
  ...DATA_REAR_WINDOW,
  ...DATA_VERTIGO,
  ...DATA_TAXI_DRIVER,
  ...DATA_RAGING_BULL,
  ...DATA_DOUBLE_INDEMNITY,
  ...DATA_THE_GREAT_DICTATOR,
  ...DATA_THE_BRIDGE_ON_THE_RIVER_KWAI,
  ...DATA_LAWRNCE_OF_ARABIA,
  ...DATA_SINGIN_IN_THE_RAIN,
  ...DATA_ALL_ABOUT_EVE,
  ...DATA_THE_GRAPES_OF_WRATH,
  ...DATA_ON_THE_WATER_FRONT,
  ...DATA_TO_KILL_A_MOCKINGBIRD,
  ...DATA_THE_WIZARD_OF_OZ,
  ...DATA_BEN_HUR,
  ...DATA_THE_SOUND_OF_MUSIC,
  ...DATA_THE_TREASURE_OF_THE_SIERRA_MADRE,
  ...DATA_DR_STRANGE_LOVE,
  ...DATA_AMADEUS,
  ...DATA_THE_DEER_HUNTER,
  ...DATA_ROCKY,
  ...DATA_M,
  ...DATA_THE_THIRD_MAN,
  ...DATA_CINEMA_PARADISO,
  ...DATA_BICYCLE_THIEVES,
  ...DATA_PATHS_OF_GLORY,
  ...DATA_A_CLOCK_WORK_ORANGE,
  ...DATA_ALIEN,
  ...DATA_ALIEN_1986,
  ...DATA_THE_TERMINATOR,
  ...DATA_THE_TERMINATOR_2,
  ...DATA_THE_EXORCIST,
  ...DATA_RAIDERS_OF_THE_LOST_ARK,
  ...DATA_GLADIATOR,
  ...DATA_BRAVE_HEART,
  ...DATA_UN_FORGIVEN,
  ...DATA_GRAN_TORINO,
  ...DATA_MILLION_DOLLAR_BABY,
  ...DATA_THE_LOIN_KING,
  ...DATA_TOY_STORY,
  ...DATA_FINDING_NEMO,
  ...DATA_WALL_E,
  ...DATA_UP,
  ...DATA_THE_INCREDIBLES,
  ...DATA_RATOUILLE,
  ...DATA_COCO,
  ...DATA_INSIDE_OUT,
  ...DATA_INTO_THE_SPIDER_VERS,
  ...DATA_SHOW_TO_TRAIN_YOUR_DRAGON,
  ...DATA_SHREK,
  ...DATA_MONSTERS,
  ...DATA_THE_IRON_GIANT,
  ...DATA_BEAUTY_AND_THE_BEAST,
  ...DATA_ALAD_DIN,
  ...DATA_SPIRITED_AWAY,
  ...DATA_PRINCESS_MONONOKE,
  ...DATA_MY_NEIGHBOR_TOTORO,
];

export const QUOTES = shuffleArray(DATA_QUOTES);
