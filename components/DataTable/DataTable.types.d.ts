import type { PaginationProps } from "../Pagination/Pagination.types";
export interface DataTableProps {
    /**
     * Eine Liste der Datentypen für jede Spalte.
     * "text" richtet den Inhalt links aus, "numeric" richtet ihn rechts aus.
     */
    columnContentTypes: ("text" | "numeric")[];
    /**
     * Eine Liste der Spaltenüberschriften.
     */
    headings: React.ReactNode[];
    /**
     * Listen von Datenpunkten, die den Tabellenzeilen zugeordnet sind.
     */
    rows: any[][];
    /**
     * Bestimmt, ob der Inhalt in der ersten Spalte abgeschnitten statt umgebrochen wird.
     * Standardwert ist `true`.
     */
    truncate?: boolean;
    /**
     * Eine Liste der Gesamtsummen für numerische Spalten.
     * Leere Strings können als Platzhalter für Spalten ohne Summe verwendet werden.
     */
    totals?: any[];
    /**
     * Ein benutzerdefinierter Name für die Summenzeile.
     */
    totalsName?: {
        singular: React.ReactNode;
        plural: React.ReactNode;
    };
    /**
     * Bestimmt die Platzierung der Summenzeile (im Header oder Footer).
     */
    showTotalsInFooter?: boolean;
    /**
     * Inhalt, der in einer einzigen, zentrierten Zelle im Tabellen-Footer angezeigt wird.
     */
    footerContent?: React.ReactNode;
    /**
     * Eine Liste von Booleans, die festlegen, ob das Sortieren für jede Spalte aktiviert ist.
     * Standardmäßig `false` für alle Spalten.
     */
    sortable?: boolean[];
    /**
     * Die Sortierrichtung der Tabelle beim ersten Klick auf eine sortierbare Spaltenüberschrift.
     * Standardwert ist `ascending`.
     */
    defaultSortDirection?: "ascending" | "descending" | "none";
    /**
     * Der Index der Spaltenüberschrift, nach der die Tabelle initial sortiert wird.
     * Standardwert ist die erste Spalte (0).
     */
    initialSortColumnIndex?: number;
    /**
     * Callback-Funktion, die beim Klick auf eine sortierbare Spaltenüberschrift ausgelöst wird.
     */
    onSort?: (headingIndex: number, direction: "ascending" | "descending" | "none") => void;
    /**
     * Pagination-Eigenschaften
     */
    pagination?: {
        /**
         * Aktuelle Seitenzahl (beginnend bei 1)
         */
        currentPage: number;
        /**
         * Anzahl der Elemente pro Seite
         */
        pageSize: number;
        /**
         * Gesamtanzahl der Elemente
         */
        totalItems: number;
        /**
         * Callback für Seitenwechsel
         */
        onPageChange: (page: number) => void;
        /**
         * Callback für Änderung der Seitenlänge
         */
        onPageSizeChange?: (pageSize: number) => void;
        /**
         * Optionale Auswahlmöglichkeiten für Seitenlänge
         */
        pageSizeOptions?: number[];
    } & Omit<PaginationProps, "hasNext" | "hasPrevious" | "onNext" | "onPrevious" | "label">;
}
//# sourceMappingURL=DataTable.types.d.ts.map