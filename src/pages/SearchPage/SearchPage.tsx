import { SearchInput } from "../../components/SearchInput/SearchInput";
import DevFinderLogo from '../../assets/devfinder-logo.svg?react'
import styles from "./SearchPage.module.scss"

export function SearchPage (){
  return(
    <div className={styles.container}>
      <DevFinderLogo style={{ width: "259px", height: "77px", flexShrink: "0" }}/>
      <SearchInput />
    </div>
  )
}